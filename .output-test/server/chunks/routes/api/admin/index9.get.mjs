import { a as defineValidatedHandler, l as listResponse } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, R as store } from '../../../nitro/nitro.mjs';
import { isNull } from 'drizzle-orm';
import { d as customerListQuerySchema } from '../../../_/marketing.mjs';
import { l as listCustomers } from '../../../_/customer-admin.mjs';
import 'zod';
import '../../../_/crypto.mjs';
import 'node:crypto';
import '../../../_/roles.mjs';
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
import '../../../_/common.mjs';

const index_get = defineValidatedHandler({ query: customerListQuerySchema }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const [s] = await useDb().select({ currency: store.defaultCurrencyCode }).from(store).where(isNull(store.deletedAt)).limit(1);
  const { data, count } = await listCustomers(useDb(), query, (_a = s == null ? void 0 : s.currency) != null ? _a : "GHS");
  return listResponse(data, count, query.limit, query.offset);
});

export { index_get as default };
//# sourceMappingURL=index9.get.mjs.map
