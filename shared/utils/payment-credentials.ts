/**
 * Payment provider credentials that can be entered in Settings › Payments. Each field can also come
 * from an environment variable, which always wins over the saved value.
 */
export interface CredentialFieldDef {
  label: string
  env: string
  /** Secret fields are only ever shown masked. */
  secret: boolean
  required: boolean
  pattern: RegExp
  placeholder: string
  help: string
}

export interface CredentialProviderDef {
  label: string
  /** Region payment provider ids these credentials unlock. */
  providerIds: string[]
  webhookPath: string
  /** Events to subscribe to in the provider dashboard. */
  webhookEvents: string[]
  fields: Record<string, CredentialFieldDef>
}

export const CREDENTIAL_PROVIDERS = {
  stripe: {
    label: 'Stripe',
    providerIds: ['stripe'],
    webhookPath: '/api/webhooks/stripe',
    webhookEvents: ['payment_intent.amount_capturable_updated', 'payment_intent.succeeded', 'payment_intent.payment_failed', 'charge.refunded'],
    fields: {
      secretKey: {
        label: 'Secret key',
        env: 'STRIPE_SECRET_KEY',
        secret: true,
        required: true,
        pattern: /^(sk|rk)_(test|live)_[A-Za-z0-9]{8,}$/,
        placeholder: 'sk_live_…',
        help: 'Developers › API keys. A restricted key (rk_) works if it can write PaymentIntents and Refunds.',
      },
      publishableKey: {
        label: 'Publishable key',
        env: 'STRIPE_PUBLISHABLE_KEY',
        secret: false,
        required: true,
        pattern: /^pk_(test|live)_[A-Za-z0-9]{8,}$/,
        placeholder: 'pk_live_…',
        help: 'Used by the checkout page to show the card form.',
      },
      webhookSecret: {
        label: 'Webhook signing secret',
        env: 'STRIPE_WEBHOOK_SECRET',
        secret: true,
        required: false,
        pattern: /^whsec_[A-Za-z0-9]{8,}$/,
        placeholder: 'whsec_…',
        help: 'Shown after you add the webhook endpoint below. Without it, Stripe webhooks are rejected.',
      },
    },
  },
  paystack: {
    label: 'Paystack',
    providerIds: ['paystack', 'paystack-momo'],
    webhookPath: '/api/webhooks/paystack',
    webhookEvents: ['charge.success', 'charge.failed', 'refund.processed'],
    fields: {
      secretKey: {
        label: 'Secret key',
        env: 'PAYSTACK_SECRET_KEY',
        secret: true,
        required: true,
        pattern: /^sk_(test|live)_[A-Za-z0-9]{8,}$/,
        placeholder: 'sk_live_…',
        help: 'Settings › API Keys & Webhooks. It also verifies webhook signatures, so no separate webhook secret is needed.',
      },
    },
  },
} satisfies Record<string, CredentialProviderDef>

export type CredentialProvider = keyof typeof CREDENTIAL_PROVIDERS
export const CREDENTIAL_PROVIDER_IDS = Object.keys(CREDENTIAL_PROVIDERS) as CredentialProvider[]

export function isCredentialProvider(id: string): id is CredentialProvider {
  return Object.hasOwn(CREDENTIAL_PROVIDERS, id)
}

/** `test` or `live` from a Stripe/Paystack key prefix, or null when the key doesn't say. */
export function keyMode(value: string | null | undefined): 'test' | 'live' | null {
  const m = /^[a-z]+_(test|live)_/.exec(value ?? '')
  return (m?.[1] as 'test' | 'live' | undefined) ?? null
}

/** A short, safe-to-show form of a key: `sk_test_…91c0`. Public keys show a little more. */
export function credentialHint(value: string, secret: boolean): string {
  const prefix = /^[a-z]+_(?:(?:test|live)_)?/.exec(value)?.[0] ?? ''
  const tail = value.slice(secret ? -4 : -8)
  return `${prefix}…${tail}`
}
