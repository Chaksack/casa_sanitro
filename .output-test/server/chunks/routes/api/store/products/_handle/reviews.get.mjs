import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { a as requirePublishableKey } from '../../../../../_/auth.mjs';
import { u as useDb, m as product, n as notFound, aQ as productReview } from '../../../../../nitro/nitro.mjs';
import { and, eq, isNull, desc, sql } from 'drizzle-orm';
import { z } from 'zod';
import '../../../../../_/crypto.mjs';
import 'node:crypto';
import '../../../../../_/roles.mjs';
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

const reviews_get = defineValidatedHandler({ params: z.object({ handle: z.string().max(160) }) }, async (event, { params }) => {
  var _a, _b;
  await requirePublishableKey(event);
  const db = useDb();
  const [p] = await db.select({ id: product.id }).from(product).where(and(eq(product.handle, params.handle), isNull(product.deletedAt), eq(product.status, "published")));
  if (!p) throw notFound("Product");
  const where = and(eq(productReview.productId, p.id), eq(productReview.status, "approved"));
  const [rows, [summary]] = await Promise.all([
    db.select({ id: productReview.id, authorName: productReview.authorName, rating: productReview.rating, title: productReview.title, body: productReview.body, createdAt: productReview.createdAt }).from(productReview).where(where).orderBy(desc(productReview.createdAt)).limit(20),
    db.select({ count: sql`count(*)::int`, average: sql`round(avg(${productReview.rating})::numeric, 1)::float` }).from(productReview).where(where)
  ]);
  return { data: rows, count: (_a = summary == null ? void 0 : summary.count) != null ? _a : 0, average: (_b = summary == null ? void 0 : summary.average) != null ? _b : null };
});

export { reviews_get as default };
//# sourceMappingURL=reviews.get.mjs.map
