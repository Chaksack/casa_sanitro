import { y as defineEventHandler, b1 as readRawBody, E as setResponseStatus, b2 as getRequestHeaders } from '../../../nitro/nitro.mjs';
import { u as usePaymentProvider } from '../../../_/payments.mjs';
import { u as useCheckoutDeps } from '../../../_/checkout.mjs';
import { h as handlePaymentWebhook } from '../../../_/payment-webhooks.mjs';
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
import 'stripe';
import '../../../_/checkout2.mjs';
import '../../../_/cart.mjs';
import '../../../_/totals.mjs';
import '../../../_/inventory.mjs';

const paystack_post = defineEventHandler(async (event) => {
  var _a, _b;
  const raw = (_a = await readRawBody(event, "utf8")) != null ? _a : "";
  let provider;
  try {
    provider = await usePaymentProvider("paystack");
  } catch {
    setResponseStatus(event, 503);
    return { code: "provider_not_configured", message: "paystack is not configured" };
  }
  const headers = Object.fromEntries(Object.entries(getRequestHeaders(event)).map(([k, v]) => [k.toLowerCase(), v]));
  const evt = await ((_b = provider.parseWebhook) == null ? void 0 : _b.call(provider, raw, headers));
  if (!evt) {
    setResponseStatus(event, 400);
    return { code: "invalid_signature", message: "Webhook signature verification failed" };
  }
  const result = await handlePaymentWebhook(useCheckoutDeps(), "paystack", evt);
  return { received: true, ...result };
});

export { paystack_post as default };
//# sourceMappingURL=paystack.post.mjs.map
