import { a as defineValidatedHandler, l as listResponse } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, g as auditLog, h as user, b as apiKey } from '../../../nitro/nitro.mjs';
import { and, ilike, eq, desc, count, inArray } from 'drizzle-orm';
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

const index_get = defineValidatedHandler(
  { query: z.object({ limit: z.coerce.number().int().min(1).max(200).default(50), offset: z.coerce.number().int().min(0).default(0), action: z.string().max(80).optional(), resourceType: z.string().max(80).optional(), actorType: z.enum(["user", "api_key", "customer", "system"]).optional() }) },
  async (event, { query }) => {
    var _a;
    await requireAdmin(event, "admin");
    const db = useDb();
    const where = and(query.action ? ilike(auditLog.action, `${query.action}%`) : void 0, query.resourceType ? eq(auditLog.resourceType, query.resourceType) : void 0, query.actorType ? eq(auditLog.actorType, query.actorType) : void 0);
    const [rows, [total]] = await Promise.all([db.select().from(auditLog).where(where).orderBy(desc(auditLog.createdAt)).limit(query.limit).offset(query.offset), db.select({ value: count() }).from(auditLog).where(where)]);
    const userIds = [...new Set(rows.filter((r) => r.actorType === "user" && r.actorId).map((r) => r.actorId))];
    const keyIds = [...new Set(rows.filter((r) => r.actorType === "api_key" && r.actorId).map((r) => r.actorId))];
    const [users, keys] = await Promise.all([
      userIds.length ? db.select({ id: user.id, email: user.email }).from(user).where(inArray(user.id, userIds)) : Promise.resolve([]),
      keyIds.length ? db.select({ id: apiKey.id, title: apiKey.title }).from(apiKey).where(inArray(apiKey.id, keyIds)) : Promise.resolve([])
    ]);
    return listResponse(
      rows.map((r) => {
        var _a2, _b, _c, _d;
        return { ...r, actorLabel: r.actorType === "user" ? (_b = (_a2 = users.find((u) => u.id === r.actorId)) == null ? void 0 : _a2.email) != null ? _b : "Deleted user" : r.actorType === "api_key" ? `Key \xB7 ${(_d = (_c = keys.find((k) => k.id === r.actorId)) == null ? void 0 : _c.title) != null ? _d : r.actorId}` : r.actorType === "system" ? "System" : "Customer" };
      }),
      (_a = total == null ? void 0 : total.value) != null ? _a : 0,
      query.limit,
      query.offset
    );
  }
);

export { index_get as default };
//# sourceMappingURL=index2.get.mjs.map
