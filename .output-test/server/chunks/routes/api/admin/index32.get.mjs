import { a as defineValidatedHandler, l as listResponse } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, h as user } from '../../../nitro/nitro.mjs';
import { and, isNull, or, ilike, asc, count } from 'drizzle-orm';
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

const index_get = defineValidatedHandler({ query: listQuerySchema }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const db = useDb();
  const where = and(
    isNull(user.deletedAt),
    query.q ? or(ilike(user.email, `%${query.q}%`), ilike(user.firstName, `%${query.q}%`), ilike(user.lastName, `%${query.q}%`)) : void 0
  );
  const [rows, [total]] = await Promise.all([
    db.select({ id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role, lastLoginAt: user.lastLoginAt, createdAt: user.createdAt }).from(user).where(where).orderBy(asc(user.createdAt)).limit(query.limit).offset(query.offset),
    db.select({ value: count() }).from(user).where(where)
  ]);
  return listResponse(rows, (_a = total == null ? void 0 : total.value) != null ? _a : 0, query.limit, query.offset);
});

export { index_get as default };
//# sourceMappingURL=index32.get.mjs.map
