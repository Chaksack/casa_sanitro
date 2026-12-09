import { a as defineValidatedHandler, l as listResponse } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, l as productCollection, m as product } from '../../../nitro/nitro.mjs';
import { and, isNull, ilike, count, eq, asc } from 'drizzle-orm';
import { l as listQuerySchema } from '../../../_/common.mjs';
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

const index_get = defineValidatedHandler({ query: listQuerySchema.extend({ limit: listQuerySchema.shape.limit.default(100) }) }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const db = useDb();
  const where = and(isNull(productCollection.deletedAt), query.q ? ilike(productCollection.title, `%${query.q}%`) : void 0);
  const [rows, [total]] = await Promise.all([
    db.select({
      id: productCollection.id,
      title: productCollection.title,
      handle: productCollection.handle,
      description: productCollection.description,
      thumbnail: productCollection.thumbnail,
      createdAt: productCollection.createdAt,
      productCount: count(product.id)
    }).from(productCollection).leftJoin(product, and(eq(product.collectionId, productCollection.id), isNull(product.deletedAt))).where(where).groupBy(productCollection.id).orderBy(asc(productCollection.title)).limit(query.limit).offset(query.offset),
    db.select({ value: count() }).from(productCollection).where(where)
  ]);
  return listResponse(rows, (_a = total == null ? void 0 : total.value) != null ? _a : 0, query.limit, query.offset);
});

export { index_get as default };
//# sourceMappingURL=index5.get.mjs.map
