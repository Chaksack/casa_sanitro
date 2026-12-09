import { d as defineApiHandler } from '../../../../../_/api.mjs';
import { a as requirePublishableKey, b as requireCustomer } from '../../../../../_/auth.mjs';
import { u as useDb, P as customerAddress } from '../../../../../nitro/nitro.mjs';
import { and, eq, isNull, asc } from 'drizzle-orm';
import 'zod';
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

const index_get = defineApiHandler(async (event) => {
  await requirePublishableKey(event);
  const actor = await requireCustomer(event);
  const rows = await useDb().select().from(customerAddress).where(and(eq(customerAddress.customerId, actor.id), isNull(customerAddress.deletedAt))).orderBy(asc(customerAddress.createdAt));
  return { data: rows };
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
