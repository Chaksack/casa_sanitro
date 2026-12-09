import { a as defineValidatedHandler, l as listResponse } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, aE as orderReturn, x as customer, Q as order, aJ as returnItem } from '../../../nitro/nitro.mjs';
import { eq, desc, count, and, inArray } from 'drizzle-orm';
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

const index_get = defineValidatedHandler({ query: z.object({ limit: z.coerce.number().int().min(1).max(200).default(20), offset: z.coerce.number().int().min(0).default(0), status: z.enum(["requested", "received", "canceled"]).optional() }) }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const db = useDb();
  const where = query.status ? eq(orderReturn.status, query.status) : void 0;
  const [rows, [total]] = await Promise.all([
    db.select({ id: orderReturn.id, status: orderReturn.status, refundAmount: orderReturn.refundAmount, exchangeId: orderReturn.exchangeId, createdAt: orderReturn.createdAt, receivedAt: orderReturn.receivedAt, orderId: order.id, displayId: order.displayId, currencyCode: order.currencyCode, email: order.email, firstName: customer.firstName, lastName: customer.lastName }).from(orderReturn).innerJoin(order, eq(order.id, orderReturn.orderId)).leftJoin(customer, eq(customer.id, order.customerId)).where(where).orderBy(desc(orderReturn.createdAt)).limit(query.limit).offset(query.offset),
    db.select({ value: count() }).from(orderReturn).where(where)
  ]);
  const qty = rows.length ? await db.select({ returnId: returnItem.returnId, quantity: returnItem.quantity }).from(returnItem).where(and(inArray(returnItem.returnId, rows.map((r) => r.id)))) : [];
  return listResponse(rows.map((r) => ({ ...r, itemCount: qty.filter((q) => q.returnId === r.id).reduce((a, q) => a + q.quantity, 0) })), (_a = total == null ? void 0 : total.value) != null ? _a : 0, query.limit, query.offset);
});

export { index_get as default };
//# sourceMappingURL=index25.get.mjs.map
