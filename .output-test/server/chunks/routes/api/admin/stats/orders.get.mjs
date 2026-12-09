import { d as defineApiHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb, R as store } from '../../../../nitro/nitro.mjs';
import { isNull } from 'drizzle-orm';
import { o as orderStats } from '../../../../_/order-admin.mjs';
import 'zod';
import '../../../../_/crypto.mjs';
import 'node:crypto';
import '../../../../_/roles.mjs';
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

const orders_get = defineApiHandler(async (event) => {
  var _a;
  await requireAdmin(event);
  const [s] = await useDb().select({ currency: store.defaultCurrencyCode }).from(store).where(isNull(store.deletedAt)).limit(1);
  return orderStats(useDb(), (_a = s == null ? void 0 : s.currency) != null ? _a : "GHS");
});

export { orders_get as default };
//# sourceMappingURL=orders.get.mjs.map
