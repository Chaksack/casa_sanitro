import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../../_/auth.mjs';
import { r as rateLimit } from '../../../../../_/rate-limit.mjs';
import { c as usePaymentCredentials, d as checkStripeKey, e as checkPaystackKey, C as CREDENTIAL_PROVIDER_IDS } from '../../../../../_/payments.mjs';
import { z } from 'zod';
import '../../../../../nitro/nitro.mjs';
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
import 'drizzle-orm';
import 'resend';
import 'node:url';
import 'ipx';
import '../../../../../_/crypto.mjs';
import '../../../../../_/roles.mjs';
import 'stripe';

const params = z.object({ provider: z.enum(CREDENTIAL_PROVIDER_IDS) });
const test_post = defineValidatedHandler({ params }, async (event, { params: params2 }) => {
  await requireAdmin(event, "admin");
  await rateLimit(event, "payment-credential-test", 20, 600);
  const creds = await usePaymentCredentials();
  const secretKey = params2.provider === "stripe" ? creds.stripe.secretKey.value : creds.paystack.secretKey.value;
  if (!secretKey) return { ok: false, detail: "Add a secret key first" };
  return params2.provider === "stripe" ? checkStripeKey(secretKey) : checkPaystackKey(secretKey);
});

export { test_post as default };
//# sourceMappingURL=test.post.mjs.map
