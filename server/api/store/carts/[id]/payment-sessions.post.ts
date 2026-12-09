import { z } from 'zod'
import { idParamSchema } from '#shared/schemas/common'
import { createPaymentSession } from '../../../../services/checkout'
import { isProviderConfigured } from '../../../../services/payment-credentials'
import { PaymentProviderError } from '../../../../providers/payment/types'

export default defineValidatedHandler({ params: idParamSchema, body: z.object({ providerId: z.string().min(1).max(40) }) }, async (event, { params, body }) => {
  await storeCart(event, params.id)
  await rateLimit(event, 'payment-session', 30, 600)
  const creds = await usePaymentCredentials()
  if (!isProviderConfigured(creds, body.providerId)) throw apiError(400, 'payment_provider_unavailable', `Payment provider "${body.providerId}" is not available`)
  try {
    const session = await createPaymentSession(useCheckoutDeps(), params.id, body.providerId)
    // Stripe's card form needs the publishable key, which may be saved in Settings › Payments rather than built in.
    if (session.providerId === 'stripe') return { session: { ...session, data: { ...session.data, publishableKey: creds.stripe.publishableKey!.value } } }
    return { session }
  } catch (err) {
    if (err instanceof PaymentProviderError) throw apiError(502, 'payment_provider_error', `${err.provider}: ${err.message}`)
    throw err
  }
})
