import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { a as useConfiguredProviders } from '../../../_/payments.mjs';
import '../../../nitro/nitro.mjs';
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
import 'zod';
import '../../../_/crypto.mjs';
import '../../../_/roles.mjs';
import 'stripe';

const PAYMENT_PROVIDERS = {
  paystack: { id: "paystack", label: "Paystack", currencies: ["GHS", "NGN", "USD"] },
  "paystack-momo": { id: "paystack-momo", label: "Mobile money", currencies: ["GHS"] },
  stripe: { id: "stripe", label: "Stripe", currencies: ["EUR", "GBP", "USD"] },
  manual: { id: "manual", label: "Cash on delivery", currencies: [] }
};

const index_get = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const configured = await useConfiguredProviders();
  return { data: Object.values(PAYMENT_PROVIDERS).map((p) => ({ ...p, configured: configured(p.id) })) };
});

export { index_get as default };
//# sourceMappingURL=index16.get.mjs.map
