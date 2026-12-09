import { d as defineApiHandler } from '../../../_/api.mjs';
import { a as requirePublishableKey } from '../../../_/auth.mjs';
import { u as useDb, m as product, l as productCollection, a8 as productSalesChannel } from '../../../nitro/nitro.mjs';
import { count, and, eq, isNull, exists, sql, inArray, asc } from 'drizzle-orm';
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

const index_get = defineApiHandler(async (event) => {
  const { salesChannelIds } = await requirePublishableKey(event);
  const db = useDb();
  const rows = await db.select({ id: productCollection.id, title: productCollection.title, handle: productCollection.handle, description: productCollection.description, thumbnail: productCollection.thumbnail, productCount: count(product.id) }).from(productCollection).leftJoin(
    product,
    and(
      eq(product.collectionId, productCollection.id),
      isNull(product.deletedAt),
      eq(product.status, "published"),
      exists(db.select({ x: sql`1` }).from(productSalesChannel).where(and(eq(productSalesChannel.productId, product.id), inArray(productSalesChannel.salesChannelId, salesChannelIds))))
    )
  ).where(isNull(productCollection.deletedAt)).groupBy(productCollection.id).orderBy(asc(productCollection.title));
  return { data: rows };
});

export { index_get as default };
//# sourceMappingURL=index2.get.mjs.map
