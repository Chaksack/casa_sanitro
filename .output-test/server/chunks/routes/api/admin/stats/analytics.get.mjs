import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb, R as store, Q as order, T as orderItem, s as salesChannel } from '../../../../nitro/nitro.mjs';
import { isNull, and, eq, ne, gte, sql, desc } from 'drizzle-orm';
import { z } from 'zod';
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

const analytics_get = defineValidatedHandler({ query: z.object({ days: z.coerce.number().int().min(7).max(365).default(30) }) }, async (event, { query }) => {
  var _a, _b;
  await requireAdmin(event);
  const db = useDb();
  const [s] = await db.select({ currency: store.defaultCurrencyCode }).from(store).where(isNull(store.deletedAt)).limit(1);
  const currency = (_a = s == null ? void 0 : s.currency) != null ? _a : "GHS";
  const since = new Date(Date.now() - query.days * 864e5);
  since.setHours(0, 0, 0, 0);
  const live = and(isNull(order.deletedAt), eq(order.isDraft, false), ne(order.status, "canceled"), eq(order.currencyCode, currency), gte(order.createdAt, since));
  const [daily, products, channels] = await Promise.all([
    db.select({ day: sql`to_char(date_trunc('day', ${order.createdAt}), 'YYYY-MM-DD')`, sales: sql`sum(${order.total} - ${order.refundedTotal})::int`, orders: sql`count(*)::int` }).from(order).where(live).groupBy(sql`1`).orderBy(sql`1`),
    db.select({ productId: orderItem.productId, title: orderItem.title, units: sql`sum(${orderItem.quantity})::int`, revenue: sql`sum(${orderItem.total})::int` }).from(orderItem).innerJoin(order, eq(order.id, orderItem.orderId)).where(live).groupBy(orderItem.productId, orderItem.title).orderBy(desc(sql`4`)).limit(8),
    db.select({ name: salesChannel.name, orders: sql`count(*)::int`, sales: sql`sum(${order.total})::int` }).from(order).innerJoin(salesChannel, eq(salesChannel.id, order.salesChannelId)).where(live).groupBy(salesChannel.name).orderBy(desc(sql`3`))
  ]);
  const series = [];
  for (let d = new Date(since); d <= /* @__PURE__ */ new Date(); d.setDate(d.getDate() + 1)) {
    const key = d.toISOString().slice(0, 10);
    series.push((_b = daily.find((x) => x.day === key)) != null ? _b : { day: key, sales: 0, orders: 0 });
  }
  return { currencyCode: currency, days: query.days, series, topProducts: products, channels };
});

export { analytics_get as default };
//# sourceMappingURL=analytics.get.mjs.map
