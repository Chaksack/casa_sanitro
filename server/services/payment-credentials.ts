/**
 * Payment provider credentials: environment variables first, then values saved in Settings › Payments
 * (encrypted in `payment_credential`). Nothing here returns a secret to a client; callers that render
 * credentials use `hint`.
 */
import { and, eq, inArray } from 'drizzle-orm'
import type { DbLike } from '../db/client'
import * as t from '../db/schema'
import { CREDENTIAL_PROVIDERS, CREDENTIAL_PROVIDER_IDS, credentialHint, type CredentialFieldDef, type CredentialProvider } from '../../shared/utils/payment-credentials'
import { openSecret, sealSecret } from '../utils/secret-box'
import { badRequest } from './errors'

export type CredentialSource = 'env' | 'saved' | null

export interface ResolvedField {
  /** The usable value, or '' when unset or unreadable. Server-side only. */
  value: string
  source: CredentialSource
  hint: string | null
  /** A saved value exists but can't be decrypted (NUXT_APP_SECRET changed). Re-enter it. */
  unreadable: boolean
  updatedAt: Date | null
}

export type ResolvedCredentials = Record<CredentialProvider, Record<string, ResolvedField>>

type Row = typeof t.paymentCredential.$inferSelect

export interface CredentialContext {
  db: DbLike
  /** Encryption key; null when no server secret is configured (saved values then can't be read). */
  key: Buffer | null
  /** Environment values by variable name (STRIPE_SECRET_KEY, …). Empty strings count as unset. */
  env: Record<string, string | undefined>
}

const aad = (provider: string, field: string) => `payment_credential:${provider}:${field}`

function fields(provider: CredentialProvider): [string, CredentialFieldDef][] {
  return Object.entries(CREDENTIAL_PROVIDERS[provider].fields)
}

/** Pure merge of env values and saved rows. Exported for unit tests. */
export function mergeCredentials(rows: Row[], env: CredentialContext['env'], open: (row: Row) => string | null): ResolvedCredentials {
  const out = {} as ResolvedCredentials
  for (const provider of CREDENTIAL_PROVIDER_IDS) {
    out[provider] = {}
    for (const [name, def] of fields(provider)) {
      const fromEnv = env[def.env]?.trim()
      if (fromEnv) {
        out[provider][name] = { value: fromEnv, source: 'env', hint: credentialHint(fromEnv, def.secret), unreadable: false, updatedAt: null }
        continue
      }
      const row = rows.find((r) => r.provider === provider && r.field === name)
      if (!row) {
        out[provider][name] = { value: '', source: null, hint: null, unreadable: false, updatedAt: null }
        continue
      }
      const value = open(row)
      out[provider][name] = { value: value ?? '', source: 'saved', hint: row.hint, unreadable: value === null, updatedAt: row.updatedAt }
    }
  }
  return out
}

export async function loadCredentials(ctx: CredentialContext): Promise<ResolvedCredentials> {
  const allFromEnv = CREDENTIAL_PROVIDER_IDS.every((p) => fields(p).every(([, def]) => ctx.env[def.env]?.trim()))
  const rows = allFromEnv ? [] : await ctx.db.select().from(t.paymentCredential)
  return mergeCredentials(rows, ctx.env, (row) => (ctx.key ? openSecret(ctx.key, row.ciphertext, aad(row.provider, row.field)) : null))
}

/** Whether a region payment provider id (stripe, paystack-momo, manual, …) has the keys it needs. */
export function isProviderConfigured(creds: ResolvedCredentials, providerId: string): boolean {
  if (providerId === 'manual') return true
  const provider = CREDENTIAL_PROVIDER_IDS.find((p) => (CREDENTIAL_PROVIDERS[p].providerIds as readonly string[]).includes(providerId))
  if (!provider) return false
  return fields(provider).every(([name, def]) => !def.required || Boolean(creds[provider][name]?.value))
}

/**
 * Save or clear fields for one provider. `updates[field]` is the new value, or null/'' to remove the
 * saved value. Fields not in `updates` are left alone. Fields set by an env var can't be changed here.
 */
export async function saveCredentials(ctx: CredentialContext & { key: Buffer }, provider: CredentialProvider, updates: Record<string, string | null | undefined>, actorId: string | null) {
  const defs = CREDENTIAL_PROVIDERS[provider].fields as Record<string, CredentialFieldDef>
  const errors: { path: string; message: string }[] = []
  const upserts: { field: string; value: string; def: CredentialFieldDef }[] = []
  const removals: string[] = []

  for (const [field, raw] of Object.entries(updates)) {
    if (raw === undefined) continue
    const def = defs[field]
    if (!def) {
      errors.push({ path: field, message: 'Unknown field' })
      continue
    }
    if (ctx.env[def.env]?.trim()) {
      errors.push({ path: field, message: `Set by the ${def.env} environment variable. Change it there.` })
      continue
    }
    const value = (raw ?? '').trim()
    if (!value) removals.push(field)
    else if (!def.pattern.test(value)) errors.push({ path: field, message: `Doesn't look like a ${CREDENTIAL_PROVIDERS[provider].label} ${def.label.toLowerCase()} (${def.placeholder})` })
    else upserts.push({ field, value, def })
  }
  if (errors.length) throw badRequest('Check the highlighted keys', errors)

  const now = new Date()
  for (const { field, value, def } of upserts) {
    const row = { provider, field, ciphertext: sealSecret(ctx.key, value, aad(provider, field)), hint: credentialHint(value, def.secret), updatedById: actorId, updatedAt: now }
    await ctx.db
      .insert(t.paymentCredential)
      .values(row)
      .onConflictDoUpdate({ target: [t.paymentCredential.provider, t.paymentCredential.field], set: { ciphertext: row.ciphertext, hint: row.hint, updatedById: actorId, updatedAt: now } })
  }
  if (removals.length) await ctx.db.delete(t.paymentCredential).where(and(eq(t.paymentCredential.provider, provider), inArray(t.paymentCredential.field, removals)))
  return { saved: upserts.map((u) => u.field), removed: removals }
}
