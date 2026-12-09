import { z } from 'zod'
import { CREDENTIAL_PROVIDER_IDS } from '#shared/utils/payment-credentials'
import { saveCredentials } from '../../../services/payment-credentials'

const params = z.object({ provider: z.enum(CREDENTIAL_PROVIDER_IDS as [string, ...string[]]) })
/** `{ field: "new value" }` saves, `{ field: null }` or `""` removes, omitted fields stay as they are. */
const body = z.record(z.string().max(40), z.string().max(500).nullable())

/** Save or remove payment keys. Owners only, and only from a signed-in session (not a secret API key). */
export default defineValidatedHandler({ params, body }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, 'owner')
  if (actor.type !== 'user') throw apiError(403, 'forbidden', 'Payment keys can only be changed by a signed-in owner')
  const key = paymentCredentialKey()
  if (!key) throw apiError(503, 'encryption_not_configured', 'Set NUXT_APP_SECRET before saving payment keys')
  const provider = params.provider as (typeof CREDENTIAL_PROVIDER_IDS)[number]
  const result = await saveCredentials({ ...paymentCredentialContext(), key }, provider, body, actor.id)
  // Field names only; never the values.
  await audit(event, actor, 'payment_credentials.updated', 'payment_provider', provider, result)
  return { ok: true, ...result }
})
