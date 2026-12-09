import { createCipheriv, createDecipheriv, hkdfSync, randomBytes } from 'node:crypto'

/**
 * Small authenticated-encryption box for secrets we must be able to read back (payment provider keys).
 * AES-256-GCM with a random 96-bit IV; `aad` binds the ciphertext to its row so values can't be swapped.
 * Format: `v1.<iv>.<tag>.<ciphertext>` (base64url).
 */
const VERSION = 'v1'

/** Derive a 32-byte key for one purpose from a long-lived server secret. */
export function deriveSecretKey(serverSecret: string, purpose: string): Buffer {
  if (!serverSecret) throw new Error('A server secret is required to encrypt stored credentials')
  return Buffer.from(hkdfSync('sha256', serverSecret, 'kola', purpose, 32))
}

export function sealSecret(key: Buffer, plaintext: string, aad: string): string {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  cipher.setAAD(Buffer.from(aad))
  const ct = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()])
  return [VERSION, iv.toString('base64url'), cipher.getAuthTag().toString('base64url'), ct.toString('base64url')].join('.')
}

/** Returns null when the value was sealed with another key, for another row, or was tampered with. */
export function openSecret(key: Buffer, sealed: string, aad: string): string | null {
  const [version, iv, tag, ct] = sealed.split('.')
  if (version !== VERSION || !iv || !tag || ct === undefined) return null
  try {
    const decipher = createDecipheriv('aes-256-gcm', key, Buffer.from(iv, 'base64url'))
    decipher.setAAD(Buffer.from(aad))
    decipher.setAuthTag(Buffer.from(tag, 'base64url'))
    return Buffer.concat([decipher.update(Buffer.from(ct, 'base64url')), decipher.final()]).toString('utf8')
  } catch {
    return null
  }
}
