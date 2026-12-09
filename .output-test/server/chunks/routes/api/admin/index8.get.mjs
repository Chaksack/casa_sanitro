import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, w as customerGroupMember, t as customerGroup } from '../../../nitro/nitro.mjs';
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
  const rows = await useDb().select({ id: customerGroup.id, name: customerGroup.name, createdAt: customerGroup.createdAt, memberCount: count(customerGroupMember.customerId) }).from(customerGroup).leftJoin(customerGroupMember, eq(customerGroupMember.groupId, customerGroup.id)).where(isNull(customerGroup.deletedAt)).groupBy(customerGroup.id).orderBy(asc(customerGroup.name));
  return { data: rows };
});

export { index_get as default };
//# sourceMappingURL=index8.get.mjs.map
