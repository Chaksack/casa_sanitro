import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { s as storeCart } from '../../../../../_/store2.mjs';
import { r as rateLimit } from '../../../../../_/rate-limit.mjs';
import { I as getHeader, e as badRequest, u as useDb, aZ as idempotencyKey, a as apiError, E as setResponseStatus, a_ as getStoreOrder } from '../../../../../nitro/nitro.mjs';
import { s as sha256 } from '../../../../../_/crypto.mjs';
import { eq, and, isNull, or, lt } from 'drizzle-orm';
import { u as useCheckoutDeps } from '../../../../../_/checkout.mjs';
import { i as idParamSchema } from '../../../../../_/common.mjs';
import { c as completeCart, P as PaymentRequiredError } from '../../../../../_/checkout2.mjs';
import { P as PaymentProviderError } from '../../../../../_/payments.mjs';
import 'zod';
import '../../../../../_/auth.mjs';
import '../../../../../_/roles.mjs';
import '../../../../../_/cart.mjs';
import '../../../../../_/totals.mjs';
import 'unhead/server';
import 'vue';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'nostics';
import 'uint8array-extras';
import '@neondatabase/serverless';
import 'drizzle-orm/neon-http';
import 'drizzle-orm/neon-serverless';
import 'drizzle-orm/node-postgres';
import 'pg';
import 'ws';
import 'drizzle-orm/pg-core';
import 'ulid';
import 'resend';
import 'node:url';
import 'ipx';
import '../../../../../_/inventory.mjs';
import 'stripe';

const LOCK_MS = 6e4;
async function withIdempotency(event, scope, requestFingerprint, fn) {
  const header = getHeader(event, "idempotency-key");
  if (!header) return fn();
  if (header.length > 200) throw badRequest("Idempotency-Key is too long");
  const db = useDb();
  const key = `${scope}:${header}`;
  const requestHash = sha256(requestFingerprint);
  const [claimed] = await db.insert(idempotencyKey).values({ key, scope, requestHash, lockedAt: /* @__PURE__ */ new Date() }).onConflictDoNothing().returning({ key: idempotencyKey.key });
  if (!claimed) {
    const [row] = await db.select().from(idempotencyKey).where(eq(idempotencyKey.key, key));
    if (row && row.requestHash !== requestHash) throw apiError(422, "idempotency_key_reused", "This Idempotency-Key was used for a different request");
    if (row == null ? void 0 : row.responseStatus) {
      setResponseStatus(event, row.responseStatus);
      return row.responseBody;
    }
    const [retaken] = await db.update(idempotencyKey).set({ lockedAt: /* @__PURE__ */ new Date() }).where(and(eq(idempotencyKey.key, key), isNull(idempotencyKey.responseStatus), or(isNull(idempotencyKey.lockedAt), lt(idempotencyKey.lockedAt, new Date(Date.now() - LOCK_MS))))).returning({ key: idempotencyKey.key });
    if (!retaken) throw apiError(409, "request_in_progress", "This request is already being processed");
  }
  try {
    const result = await fn();
    await db.update(idempotencyKey).set({ responseStatus: 200, responseBody: result, lockedAt: null }).where(eq(idempotencyKey.key, key));
    return result;
  } catch (err) {
    await db.delete(idempotencyKey).where(eq(idempotencyKey.key, key));
    throw err;
  }
}

const complete_post = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await storeCart(event, params.id);
  await rateLimit(event, "checkout-complete", 20, 600);
  return withIdempotency(event, "cart.complete", params.id, async () => {
    try {
      const { orderId } = await completeCart(useCheckoutDeps(), params.id);
      return { type: "order", order: await getStoreOrder(useDb(), orderId) };
    } catch (err) {
      if (err instanceof PaymentRequiredError) throw apiError(402, "payment_required", "Payment has not been completed", { status: err.status, session: err.session });
      if (err instanceof PaymentProviderError) throw apiError(502, "payment_provider_error", `${err.provider}: ${err.message}`);
      throw err;
    }
  });
});

export { complete_post as default };
//# sourceMappingURL=complete.post.mjs.map
