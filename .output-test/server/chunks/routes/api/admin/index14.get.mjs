import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, aA as invite } from '../../../nitro/nitro.mjs';
import { and, isNull, desc } from 'drizzle-orm';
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
  await requireAdmin(event, "admin");
  const rows = await useDb().select({ id: invite.id, email: invite.email, role: invite.role, expiresAt: invite.expiresAt, createdAt: invite.createdAt }).from(invite).where(and(isNull(invite.acceptedAt), isNull(invite.deletedAt))).orderBy(desc(invite.createdAt));
  return { data: rows.map((r) => ({ ...r, expired: r.expiresAt < /* @__PURE__ */ new Date() })) };
});

export { index_get as default };
//# sourceMappingURL=index14.get.mjs.map
