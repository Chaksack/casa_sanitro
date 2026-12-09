import { afterAll, describe, expect, it } from 'vitest'
import { eq } from 'drizzle-orm'
import * as t from '../../server/db/schema'
import { Client, hasServer } from './client'
import { adminClient, clientWithRole, db, publishableKey } from './helpers'

interface Field {
  key: string
  source: 'env' | 'saved' | null
  hint: string | null
}
interface Provider {
  id: string
  configured: boolean
  mode: string | null
  webhookUrl: string
  regions: { name: string }[]
  fields: Field[]
  warnings: string[]
}
interface Settings {
  canEdit: boolean
  encryptionReady: boolean
  data: Provider[]
}

const SK = 'sk_test_51HpaymentSettingsTest91c0'
const PK = 'pk_test_51HpaymentSettingsTest5678'
const envSet = Boolean(process.env.STRIPE_SECRET_KEY || process.env.STRIPE_PUBLISHABLE_KEY || process.env.PAYSTACK_SECRET_KEY)
const stripeOf = (s: Settings) => s.data.find((p) => p.id === 'stripe')!
const field = (p: Provider, key: string) => p.fields.find((f) => f.key === key)!
const storeRegions = async () => (await new Client({ 'x-publishable-api-key': await publishableKey() }).get<{ data: { name: string; paymentProviders: string[] }[] }>('/api/store/regions')).body.data

afterAll(async () => {
  if (hasServer) await db().delete(t.paymentCredential)
})

describe.skipIf(!hasServer || envSet)('payment settings', () => {
  it('saves keys encrypted, shows only masked hints and unlocks the provider at checkout', async () => {
    const owner = await adminClient()
    await db().delete(t.paymentCredential)

    const before = await owner.get<Settings>('/api/admin/payment-settings')
    expect(before.status).toBe(200)
    expect(before.body).toMatchObject({ canEdit: true, encryptionReady: true })
    expect(stripeOf(before.body)).toMatchObject({ configured: false, mode: null })
    expect(stripeOf(before.body).webhookUrl).toMatch(/\/api\/webhooks\/stripe$/)
    expect(stripeOf(before.body).warnings.join(' ')).toMatch(/checkout hides it/)
    expect((await storeRegions()).some((r) => r.paymentProviders.includes('stripe'))).toBe(false)

    const saved = await owner.post('/api/admin/payment-settings/stripe', { secretKey: SK, publishableKey: PK })
    expect(saved.status).toBe(200)
    expect(saved.body).toMatchObject({ saved: ['secretKey', 'publishableKey'], removed: [] })

    const res = await owner.get<Settings>('/api/admin/payment-settings')
    expect(JSON.stringify(res.body)).not.toContain(SK)
    const stripe = stripeOf(res.body)
    expect(stripe).toMatchObject({ configured: true, mode: 'test' })
    expect(field(stripe, 'secretKey')).toMatchObject({ source: 'saved', hint: 'sk_test_…91c0' })
    expect(field(stripe, 'webhookSecret')).toMatchObject({ source: null, hint: null })
    expect(stripe.warnings.join(' ')).toMatch(/webhook signing secret/)

    const rows = await db().select().from(t.paymentCredential).where(eq(t.paymentCredential.provider, 'stripe'))
    expect(rows).toHaveLength(2)
    for (const r of rows) {
      expect(r.ciphertext).not.toContain(SK)
      expect(r.ciphertext).not.toContain(PK)
    }

    const providers = await owner.get<{ data: { id: string; configured: boolean }[] }>('/api/admin/payment-providers')
    expect(providers.body.data.find((p) => p.id === 'stripe')?.configured).toBe(true)
    expect((await storeRegions()).filter((r) => r.paymentProviders.includes('stripe')).length).toBeGreaterThan(0)

    const audit = await db().select().from(t.auditLog).where(eq(t.auditLog.action, 'payment_credentials.updated'))
    expect(JSON.stringify(audit)).not.toContain(SK)
  })

  it('validates key formats and removes saved keys', async () => {
    const owner = await adminClient()
    const bad = await owner.post<{ code: string; details: { path: string }[] }>('/api/admin/payment-settings/stripe', { secretKey: 'pk_test_wrongkindofkey1', webhookSecret: 'nope' })
    expect(bad.status).toBe(400)
    expect(bad.body.details.map((d) => d.path).sort()).toEqual(['secretKey', 'webhookSecret'])
    expect((await owner.post('/api/admin/payment-settings/stripe', { madeUp: 'x' })).status).toBe(400)
    expect((await owner.post('/api/admin/payment-settings/paypal', { secretKey: SK })).status).toBe(400)

    const removed = await owner.post('/api/admin/payment-settings/stripe', { publishableKey: null })
    expect(removed.body).toMatchObject({ saved: [], removed: ['publishableKey'] })
    const stripe = stripeOf((await owner.get<Settings>('/api/admin/payment-settings')).body)
    expect(stripe.configured).toBe(false)
    expect(field(stripe, 'secretKey').source).toBe('saved')
  })

  it('lets admins view and test but only owners save', async () => {
    const admin = await clientWithRole('admin')
    const view = await admin.get<Settings>('/api/admin/payment-settings')
    expect(view.status).toBe(200)
    expect(view.body.canEdit).toBe(false)
    expect((await admin.post('/api/admin/payment-settings/stripe', { secretKey: SK })).status).toBe(403)
    expect((await (await clientWithRole('member')).get('/api/admin/payment-settings')).status).toBe(403)
    expect((await new Client().get('/api/admin/payment-settings')).status).toBe(401)

    // Paystack has no key yet, so the test call doesn't reach the network.
    const test = await admin.post<{ ok: boolean; detail: string }>('/api/admin/payment-settings/paystack/test')
    expect(test.body).toEqual({ ok: false, detail: 'Add a secret key first' })
  })
})
