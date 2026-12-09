import { and, eq, inArray, isNull } from 'drizzle-orm'
import { hasRole } from '#shared/utils/roles'
import { CREDENTIAL_PROVIDERS, CREDENTIAL_PROVIDER_IDS, keyMode, type CredentialFieldDef } from '#shared/utils/payment-credentials'
import { region, regionPaymentProvider } from '../../../db/schema'
import { isProviderConfigured } from '../../../services/payment-credentials'

/** Settings › Payments: where each key comes from (masked), mode, webhook URL, regions and warnings. */
export default defineApiHandler(async (event) => {
  const actor = await requireAdmin(event, 'admin')
  const creds = await usePaymentCredentials()
  const allIds = CREDENTIAL_PROVIDER_IDS.flatMap((p) => CREDENTIAL_PROVIDERS[p].providerIds as readonly string[])
  const enabled = await useDb()
    .select({ providerId: regionPaymentProvider.providerId, id: region.id, name: region.name })
    .from(regionPaymentProvider)
    .innerJoin(region, and(eq(region.id, regionPaymentProvider.regionId), isNull(region.deletedAt)))
    .where(inArray(regionPaymentProvider.providerId, allIds))
  const storeUrl = useServerConfig().storeUrl.replace(/\/$/, '')

  const data = CREDENTIAL_PROVIDER_IDS.map((id) => {
    const def = CREDENTIAL_PROVIDERS[id]
    const resolved = creds[id]
    const providerIds = def.providerIds as readonly string[]
    const configured = providerIds.every((p) => isProviderConfigured(creds, p))
    const regions = [...new Map(enabled.filter((r) => providerIds.includes(r.providerId)).map((r) => [r.id, { id: r.id, name: r.name }])).values()]
    const fields = Object.entries(def.fields as Record<string, CredentialFieldDef>).map(([key, f]) => {
      const r = resolved[key]!
      return { key, label: f.label, env: f.env, secret: f.secret, required: f.required, placeholder: f.placeholder, help: f.help, source: r.source, hint: r.hint, unreadable: r.unreadable, updatedAt: r.updatedAt }
    })

    const warnings: string[] = []
    for (const f of fields) if (f.unreadable) warnings.push(`The saved ${f.label.toLowerCase()} can't be decrypted, probably because NUXT_APP_SECRET changed. Enter it again.`)
    const modes = new Set(Object.values(resolved).map((r) => keyMode(r.value)).filter(Boolean))
    if (modes.size > 1) warnings.push('These keys mix test and live mode. Use keys from the same mode.')
    if (id === 'stripe' && configured && !resolved.webhookSecret!.value) warnings.push('No webhook signing secret yet, so Stripe webhooks are rejected. Checkout still confirms payments, but refunds and failures made in the Stripe dashboard won\'t sync.')
    if (configured && !regions.length) warnings.push('Not offered at checkout yet. Enable it on a region in Settings › Regions.')
    if (!configured && regions.length) warnings.push(`Enabled on ${regions.map((r) => r.name).join(', ')}, but checkout hides it until the required keys are added.`)

    return {
      id,
      label: def.label,
      configured,
      mode: keyMode(resolved.secretKey!.value),
      webhookUrl: `${storeUrl}${def.webhookPath}`,
      webhookEvents: def.webhookEvents,
      regions,
      fields,
      warnings,
    }
  })

  return {
    canEdit: actor.type === 'user' && hasRole(actor.role, 'owner'),
    encryptionReady: Boolean(paymentCredentialKey()),
    data,
  }
})
