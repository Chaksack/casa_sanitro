import { manualProvider } from '../providers/payment/manual'
import { paystackProvider } from '../providers/payment/paystack'
import { stripeProvider } from '../providers/payment/stripe'
import type { PaymentProvider } from '../providers/payment/types'
import { isProviderConfigured, loadCredentials, type CredentialContext, type ResolvedCredentials } from '../services/payment-credentials'
import { deriveSecretKey } from './secret-box'

let cachedKey: { secret: string; key: Buffer } | null = null

/** Key that encrypts saved payment credentials, derived from NUXT_APP_SECRET. Null when it isn't set. */
export function paymentCredentialKey(): Buffer | null {
  const secret = String((useRuntimeConfig() as { appSecret?: string }).appSecret ?? '')
  if (!secret) return null
  if (cachedKey?.secret !== secret) cachedKey = { secret, key: deriveSecretKey(secret, 'payment-credentials:v1') }
  return cachedKey.key
}

export function paymentCredentialContext(): CredentialContext {
  const cfg = useServerConfig()
  return {
    db: useDb(),
    key: paymentCredentialKey(),
    env: {
      STRIPE_SECRET_KEY: cfg.stripeSecretKey,
      STRIPE_PUBLISHABLE_KEY: cfg.stripePublishableKey,
      STRIPE_WEBHOOK_SECRET: cfg.stripeWebhookSecret,
      PAYSTACK_SECRET_KEY: cfg.paystackSecretKey,
    },
  }
}

/** Env vars first, then keys saved in Settings › Payments. */
export function usePaymentCredentials(): Promise<ResolvedCredentials> {
  return loadCredentials(paymentCredentialContext())
}

/** `(providerId) => boolean`: whether checkout can offer that provider. */
export async function useConfiguredProviders(): Promise<(providerId: string) => boolean> {
  const creds = await usePaymentCredentials()
  return (id) => isProviderConfigured(creds, id)
}

/**
 * Resolve a provider by id. Throws when its secret key isn't available. Server-side operations
 * (capture, refund, webhooks) only need the secret key, so they keep working even if the Stripe
 * publishable key is removed.
 */
export async function usePaymentProvider(id: string): Promise<PaymentProvider> {
  if (id === 'manual') return manualProvider()
  const creds = await usePaymentCredentials()
  switch (id) {
    case 'paystack':
    case 'paystack-momo': {
      const key = creds.paystack.secretKey!.value
      if (!key) break
      return paystackProvider(key, { id, channels: id === 'paystack-momo' ? ['mobile_money'] : ['card', 'bank', 'mobile_money'] })
    }
    case 'stripe': {
      const key = creds.stripe.secretKey!.value
      if (!key) break
      return stripeProvider(key, creds.stripe.webhookSecret!.value || undefined)
    }
  }
  throw apiError(400, 'payment_provider_unavailable', `Payment provider "${id}" is not available`)
}
