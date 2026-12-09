import { d as defineApiHandler } from '../../../_/api.mjs';
import { a as requirePublishableKey } from '../../../_/auth.mjs';
import { u as useDb, j as productCategory } from '../../../nitro/nitro.mjs';
import { and, isNull, eq, asc } from 'drizzle-orm';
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
  await requirePublishableKey(event);
  const rows = await useDb().select({ id: productCategory.id, name: productCategory.name, handle: productCategory.handle, description: productCategory.description, parentId: productCategory.parentId, rank: productCategory.rank }).from(productCategory).where(and(isNull(productCategory.deletedAt), eq(productCategory.isActive, true), eq(productCategory.isInternal, false))).orderBy(asc(productCategory.rank), asc(productCategory.name));
  return { data: rows };
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
