import { randomBytes, createHash, timingSafeEqual } from 'node:crypto';

const sha256 = (value) => createHash("sha256").update(value).digest("hex");
function randomToken(prefix = "", bytes = 24) {
  return `${prefix}${randomBytes(bytes).toString("base64url")}`;
}
function safeEqual(a, b) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}
function redact(token) {
  return `${token.slice(0, 3)}\u2026${token.slice(-4)}`;
}

export { redact as a, safeEqual as b, randomToken as r, sha256 as s };
//# sourceMappingURL=crypto.mjs.map
