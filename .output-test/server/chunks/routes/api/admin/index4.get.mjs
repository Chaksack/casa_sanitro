import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, k as productCategoryProduct, j as productCategory } from '../../../nitro/nitro.mjs';
import { count, eq, isNull, asc } from 'drizzle-orm';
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
  await requireAdmin(event);
  const rows = await useDb().select({
    id: productCategory.id,
    name: productCategory.name,
    handle: productCategory.handle,
    description: productCategory.description,
    parentId: productCategory.parentId,
    rank: productCategory.rank,
    isActive: productCategory.isActive,
    isInternal: productCategory.isInternal,
    productCount: count(productCategoryProduct.productId)
  }).from(productCategory).leftJoin(productCategoryProduct, eq(productCategoryProduct.categoryId, productCategory.id)).where(isNull(productCategory.deletedAt)).groupBy(productCategory.id).orderBy(asc(productCategory.rank), asc(productCategory.name));
  return { data: rows };
});

export { index_get as default };
//# sourceMappingURL=index4.get.mjs.map
