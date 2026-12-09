import { z } from 'zod'
import { CREDENTIAL_PROVIDER_IDS } from '#shared/utils/payment-credentials'
import { checkPaystackKey } from '../../../../providers/payment/paystack'
import { checkStripeKey } from '../../../../providers/payment/stripe'

const params = z.object({ provider: z.enum(CREDENTIAL_PROVIDER_IDS as [string, ...string[]]) })

/** Make a read-only call (account balance) with the current secret key. */
export default defineValidatedHandler({ params }, async (event, { params }) => {
  await requireAdmin(event, 'admin')
  await rateLimit(event, 'payment-credential-test', 20, 600)
  const creds = await usePaymentCredentials()
  const secretKey = params.provider === 'stripe' ? creds.stripe.secretKey!.value : creds.paystack.secretKey!.value
  if (!secretKey) return { ok: false, detail: 'Add a secret key first' }
  return params.provider === 'stripe' ? checkStripeKey(secretKey) : checkPaystackKey(secretKey)
})
