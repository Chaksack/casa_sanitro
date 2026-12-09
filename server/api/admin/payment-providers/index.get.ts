import { PAYMENT_PROVIDERS } from '#shared/utils/providers'

/** Available providers and whether their credentials are configured (env vars or Settings › Payments). */
export default defineApiHandler(async (event) => {
  await requireAdmin(event)
  const configured = await useConfiguredProviders()
  return { data: Object.values(PAYMENT_PROVIDERS).map((p) => ({ ...p, configured: configured(p.id) })) }
})
