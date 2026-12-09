import { a as defineValidatedHandler, l as listResponse } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, aQ as productReview, m as product } from '../../../nitro/nitro.mjs';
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

const index_get = defineValidatedHandler({ query: z.object({ status: z.enum(["pending", "approved", "rejected"]).default("pending"), limit: z.coerce.number().int().min(1).max(200).default(20), offset: z.coerce.number().int().min(0).default(0) }) }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const db = useDb();
  const where = eq(productReview.status, query.status);
  const [rows, [total], counts] = await Promise.all([
    db.select({ r: productReview, productTitle: product.title, productHandle: product.handle }).from(productReview).innerJoin(product, eq(product.id, productReview.productId)).where(where).orderBy(desc(productReview.createdAt)).limit(query.limit).offset(query.offset),
    db.select({ value: count() }).from(productReview).where(where),
    db.select({ status: productReview.status, n: count() }).from(productReview).groupBy(productReview.status)
  ]);
  return { ...listResponse(rows.map(({ r, productTitle, productHandle }) => ({ ...r, productTitle, productHandle })), (_a = total == null ? void 0 : total.value) != null ? _a : 0, query.limit, query.offset), counts: Object.fromEntries(counts.map((c) => [c.status, c.n])) };
});

export { index_get as default };
//# sourceMappingURL=index26.get.mjs.map
