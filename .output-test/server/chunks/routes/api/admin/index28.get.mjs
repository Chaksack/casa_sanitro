import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, r as region, n as notFound, a1 as shippingOptionPrice, a0 as shippingOption } from '../../../nitro/nitro.mjs';
import { eq, and, isNull } from 'drizzle-orm';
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

const index_get = defineValidatedHandler({ query: z.object({ regionId: z.string() }) }, async (event, { query }) => {
  await requireAdmin(event);
  const db = useDb();
  const [r] = await db.select().from(region).where(eq(region.id, query.regionId));
  if (!r) throw notFound("Region");
  const rows = await db.select({ id: shippingOption.id, name: shippingOption.name, isReturn: shippingOption.isReturn, adminOnly: shippingOption.adminOnly, amount: shippingOptionPrice.amount, priceRegionId: shippingOptionPrice.regionId }).from(shippingOption).innerJoin(shippingOptionPrice, and(eq(shippingOptionPrice.shippingOptionId, shippingOption.id), eq(shippingOptionPrice.currencyCode, r.currencyCode))).where(and(isNull(shippingOption.deletedAt), eq(shippingOption.isReturn, false)));
  const unique = /* @__PURE__ */ new Map();
  for (const row of rows) if (!row.priceRegionId || row.priceRegionId === r.id) {
    if (!unique.has(row.id) || row.priceRegionId) unique.set(row.id, row);
  }
  return { data: [...unique.values()].map(({ priceRegionId: _p, ...o }) => ({ ...o, currencyCode: r.currencyCode })) };
});

export { index_get as default };
//# sourceMappingURL=index28.get.mjs.map
