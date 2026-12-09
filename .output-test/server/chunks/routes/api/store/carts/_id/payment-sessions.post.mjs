import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { s as storeCart } from '../../../../../_/store2.mjs';
import { r as rateLimit } from '../../../../../_/rate-limit.mjs';
import { c as usePaymentCredentials, i as isProviderConfigured, P as PaymentProviderError } from '../../../../../_/payments.mjs';
import { u as useCheckoutDeps } from '../../../../../_/checkout.mjs';
import { z } from 'zod';
import { i as idParamSchema } from '../../../../../_/common.mjs';
import { a as createPaymentSession } from '../../../../../_/checkout2.mjs';
import { a as apiError } from '../../../../../nitro/nitro.mjs';
import '../../../../../_/auth.mjs';
import '../../../../../_/crypto.mjs';
import 'node:crypto';
import 'drizzle-orm';
import '../../../../../_/roles.mjs';
import '../../../../../_/cart.mjs';
import '../../../../../_/totals.mjs';
import 'stripe';
import '../../../../../_/inventory.mjs';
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

const paymentSessions_post = defineValidatedHandler({ params: idParamSchema, body: z.object({ providerId: z.string().min(1).max(40) }) }, async (event, { params, body }) => {
  await storeCart(event, params.id);
  await rateLimit(event, "payment-session", 30, 600);
  const creds = await usePaymentCredentials();
  if (!isProviderConfigured(creds, body.providerId)) throw apiError(400, "payment_provider_unavailable", `Payment provider "${body.providerId}" is not available`);
  try {
    const session = await createPaymentSession(useCheckoutDeps(), params.id, body.providerId);
    if (session.providerId === "stripe") return { session: { ...session, data: { ...session.data, publishableKey: creds.stripe.publishableKey.value } } };
    return { session };
  } catch (err) {
    if (err instanceof PaymentProviderError) throw apiError(502, "payment_provider_error", `${err.provider}: ${err.message}`);
    throw err;
  }
});

export { paymentSessions_post as default };
//# sourceMappingURL=payment-sessions.post.mjs.map
