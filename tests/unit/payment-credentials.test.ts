import { describe, expect, it } from 'vitest'
import { deriveSecretKey, openSecret, sealSecret } from '../../server/utils/secret-box'
import { isProviderConfigured, mergeCredentials } from '../../server/services/payment-credentials'
import { credentialHint, keyMode } from '../../shared/utils/payment-credentials'

const key = deriveSecretKey('test-only-app-secret-that-is-at-least-32-chars', 'payment-credentials:v1')
const SK = 'sk_test_51Habcdefghijklmnop91c0'
const row = (provider: string, field: string, value: string, k = key) => ({
  provider,
  field,
  ciphertext: sealSecret(k, value, `payment_credential:${provider}:${field}`),
  hint: credentialHint(value, true),
  updatedById: null,
  updatedAt: new Date(),
})
const open = (r: ReturnType<typeof row>) => openSecret(key, r.ciphertext, `payment_credential:${r.provider}:${r.field}`)

describe('secret box', () => {
  it('round-trips and never stores the plaintext', () => {
    const sealed = sealSecret(key, SK, 'a')
    expect(sealed).not.toContain(SK)
    expect(sealed.startsWith('v1.')).toBe(true)
    expect(openSecret(key, sealed, 'a')).toBe(SK)
    expect(sealSecret(key, SK, 'a')).not.toBe(sealed) // random IV
  })

  it('rejects another key, another row and tampering', () => {
    const sealed = sealSecret(key, SK, 'a')
    expect(openSecret(deriveSecretKey('a-different-app-secret-of-enough-length', 'payment-credentials:v1'), sealed, 'a')).toBeNull()
    expect(openSecret(key, sealed, 'b')).toBeNull()
    const [v, iv, tag, ct] = sealed.split('.')
    const flipped = (ct!.startsWith('A') ? 'B' : 'A') + ct!.slice(1)
    expect(openSecret(key, [v, iv, tag, flipped].join('.'), 'a')).toBeNull()
    expect(openSecret(key, 'garbage', 'a')).toBeNull()
  })
})

describe('payment credentials', () => {
  it('masks keys and reads the mode from the prefix', () => {
    expect(credentialHint(SK, true)).toBe('sk_test_…91c0')
    expect(credentialHint('pk_live_abcdefghijklmnop12345678', false)).toBe('pk_live_…12345678')
    expect(credentialHint('whsec_abcdefghijklmnop', true)).toBe('whsec_…mnop')
    expect(keyMode(SK)).toBe('test')
    expect(keyMode('rk_live_abc')).toBe('live')
    expect(keyMode('whsec_abc')).toBeNull()
  })

  it('prefers env vars over saved rows and flags unreadable rows', () => {
    const rows = [row('stripe', 'secretKey', SK), row('stripe', 'publishableKey', 'pk_test_abcdefghij12345678'), row('paystack', 'secretKey', 'sk_test_paystackkey0001', deriveSecretKey('old-secret-that-was-rotated-away-from-x', 'payment-credentials:v1'))]
    const creds = mergeCredentials(rows, { STRIPE_SECRET_KEY: 'sk_live_fromenvironment99', STRIPE_WEBHOOK_SECRET: '' }, open)
    expect(creds.stripe.secretKey).toMatchObject({ value: 'sk_live_fromenvironment99', source: 'env' })
    expect(creds.stripe.publishableKey).toMatchObject({ value: 'pk_test_abcdefghij12345678', source: 'saved' })
    expect(creds.stripe.webhookSecret).toMatchObject({ value: '', source: null })
    expect(creds.paystack.secretKey).toMatchObject({ value: '', source: 'saved', unreadable: true })
  })

  it('needs every required field before checkout can offer a provider', () => {
    const none = mergeCredentials([], {}, open)
    expect(isProviderConfigured(none, 'manual')).toBe(true)
    expect(isProviderConfigured(none, 'stripe')).toBe(false)
    expect(isProviderConfigured(none, 'unknown')).toBe(false)
    const secretOnly = mergeCredentials([row('stripe', 'secretKey', SK)], {}, open)
    expect(isProviderConfigured(secretOnly, 'stripe')).toBe(false) // publishable key missing
    const stripe = mergeCredentials([row('stripe', 'secretKey', SK)], { STRIPE_PUBLISHABLE_KEY: 'pk_test_abcdefghij12345678' }, open)
    expect(isProviderConfigured(stripe, 'stripe')).toBe(true) // webhook secret is optional
    const paystack = mergeCredentials([row('paystack', 'secretKey', 'sk_test_paystackkey0001')], {}, open)
    expect(isProviderConfigured(paystack, 'paystack')).toBe(true)
    expect(isProviderConfigured(paystack, 'paystack-momo')).toBe(true)
  })
})
