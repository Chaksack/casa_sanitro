import { a as defineValidatedHandler, l as listResponse } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, x as customer, Q as order, ai as exchange } from '../../../nitro/nitro.mjs';
import { eq, desc, count } from 'drizzle-orm';
import { z } from 'zod';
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

const index_get = defineValidatedHandler({ query: z.object({ limit: z.coerce.number().int().min(1).max(200).default(20), offset: z.coerce.number().int().min(0).default(0) }) }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const db = useDb();
  const [rows, [total]] = await Promise.all([
    db.select({ id: exchange.id, status: exchange.status, differenceDue: exchange.differenceDue, createdAt: exchange.createdAt, orderId: order.id, displayId: order.displayId, currencyCode: order.currencyCode, email: order.email, firstName: customer.firstName, lastName: customer.lastName }).from(exchange).innerJoin(order, eq(order.id, exchange.orderId)).leftJoin(customer, eq(customer.id, order.customerId)).orderBy(desc(exchange.createdAt)).limit(query.limit).offset(query.offset),
    db.select({ value: count() }).from(exchange)
  ]);
  return listResponse(rows, (_a = total == null ? void 0 : total.value) != null ? _a : 0, query.limit, query.offset);
});

export { index_get as default };
//# sourceMappingURL=index11.get.mjs.map
