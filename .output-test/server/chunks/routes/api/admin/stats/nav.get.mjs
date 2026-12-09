import { d as defineApiHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb, Q as order } from '../../../../nitro/nitro.mjs';
import { count, and, isNull, eq, ne, inArray } from 'drizzle-orm';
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

const nav_get = defineApiHandler(async (event) => {
  var _a;
  await requireAdmin(event);
  const [row] = await useDb().select({ value: count() }).from(order).where(and(isNull(order.deletedAt), eq(order.isDraft, false), ne(order.status, "canceled"), inArray(order.fulfillmentStatus, ["not_fulfilled", "partially_fulfilled"])));
  return { unfulfilled: (_a = row == null ? void 0 : row.value) != null ? _a : 0 };
});

export { nav_get as default };
//# sourceMappingURL=nav.get.mjs.map
