import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, a8 as productSalesChannel, s as salesChannel } from '../../../nitro/nitro.mjs';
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
    id: salesChannel.id,
    name: salesChannel.name,
    description: salesChannel.description,
    isDisabled: salesChannel.isDisabled,
    createdAt: salesChannel.createdAt,
    productCount: count(productSalesChannel.productId)
  }).from(salesChannel).leftJoin(productSalesChannel, eq(productSalesChannel.salesChannelId, salesChannel.id)).where(isNull(salesChannel.deletedAt)).groupBy(salesChannel.id).orderBy(asc(salesChannel.createdAt));
  return { data: rows };
});

export { index_get as default };
//# sourceMappingURL=index27.get.mjs.map
