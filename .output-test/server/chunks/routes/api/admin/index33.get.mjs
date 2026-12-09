import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, m as product, U as productVariant } from '../../../nitro/nitro.mjs';
import { eq, and, isNull, or, ilike, asc } from 'drizzle-orm';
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

const index_get = defineValidatedHandler({ query: z.object({ q: z.string().trim().max(100).default(""), limit: z.coerce.number().int().min(1).max(50).default(20) }) }, async (event, { query }) => {
  await requireAdmin(event);
  const like = `%${query.q}%`;
  const rows = await useDb().select({ id: productVariant.id, title: productVariant.title, sku: productVariant.sku, productTitle: product.title, thumbnail: product.thumbnail, handle: product.handle }).from(productVariant).innerJoin(product, eq(product.id, productVariant.productId)).where(and(isNull(productVariant.deletedAt), isNull(product.deletedAt), query.q ? or(ilike(product.title, like), ilike(productVariant.sku, like), ilike(productVariant.title, like)) : void 0)).orderBy(asc(product.title), asc(productVariant.rank)).limit(query.limit);
  return { data: rows };
});

export { index_get as default };
//# sourceMappingURL=index33.get.mjs.map
