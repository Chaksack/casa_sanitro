import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { a as storeScope } from '../../../_/store2.mjs';
import { u as useDb, l as productCollection, j as productCategory } from '../../../nitro/nitro.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { s as storeProductListQuerySchema } from '../../../_/store.mjs';
import { c as categoryWithDescendants, l as listStoreProducts } from '../../../_/storefront.mjs';
import 'zod';
import '../../../_/auth.mjs';
import '../../../_/crypto.mjs';
import 'node:crypto';
import '../../../_/roles.mjs';
import '../../../_/cart.mjs';
import '../../../_/totals.mjs';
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

const index_get = defineValidatedHandler({ query: storeProductListQuerySchema }, async (event, { query }) => {
  const scope = await storeScope(event, query.regionId);
  const db = useDb();
  let collectionId;
  if (query.collection) {
    const [c] = await db.select({ id: productCollection.id }).from(productCollection).where(and(eq(productCollection.handle, query.collection), isNull(productCollection.deletedAt)));
    if (!c) return { data: [], count: 0, limit: query.limit, offset: query.offset, facets: { options: {}, price: { min: null, max: null, currencyCode: scope.currencyCode } } };
    collectionId = c.id;
  }
  let categoryIds;
  if (query.category) {
    const [c] = await db.select({ id: productCategory.id }).from(productCategory).where(and(eq(productCategory.handle, query.category), isNull(productCategory.deletedAt), eq(productCategory.isActive, true)));
    categoryIds = c ? await categoryWithDescendants(db, c.id) : ["__none__"];
  }
  const result = await listStoreProducts(db, scope, {
    limit: query.limit,
    offset: query.offset,
    q: query.q,
    collectionId,
    categoryIds,
    ids: query.ids,
    minPrice: query.minPrice,
    maxPrice: query.maxPrice,
    inStock: Boolean(query.inStock),
    optionValues: query.options,
    order: query.order
  });
  return { ...result, limit: query.limit, offset: query.offset };
});

export { index_get as default };
//# sourceMappingURL=index3.get.mjs.map
