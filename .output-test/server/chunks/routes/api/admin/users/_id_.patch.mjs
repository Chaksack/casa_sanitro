import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb, h as user, n as notFound, a as apiError, c as conflict } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { and, eq, isNull, count } from 'drizzle-orm';
import { u as userUpdateSchema } from '../../../../_/auth2.mjs';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { c as canAssignRole } from '../../../../_/roles.mjs';
import 'zod';
import '../../../../_/crypto.mjs';
import 'node:crypto';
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

const _id__patch = defineValidatedHandler({ params: idParamSchema, body: userUpdateSchema }, async (event, { params, body }) => {
  var _a;
  const actor = await requireAdmin(event, "admin");
  const db = useDb();
  const [target] = await db.select().from(user).where(and(eq(user.id, params.id), isNull(user.deletedAt)));
  if (!target) throw notFound("User");
  if (!canAssignRole(actor.role, target.role)) throw apiError(403, "forbidden", `You can't modify a ${target.role}`);
  if (body.role && body.role !== target.role) {
    if (!canAssignRole(actor.role, body.role)) throw apiError(403, "forbidden", `You can't assign the ${body.role} role`);
    if (target.role === "owner") {
      const [owners] = await db.select({ value: count() }).from(user).where(and(eq(user.role, "owner"), isNull(user.deletedAt)));
      if (((_a = owners == null ? void 0 : owners.value) != null ? _a : 0) <= 1) throw conflict("The store needs at least one owner");
    }
  }
  const [row] = await db.update(user).set({ role: body.role, firstName: body.firstName, lastName: body.lastName }).where(eq(user.id, params.id)).returning({ id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role });
  await audit(event, actor, "user.updated", "user", params.id, { role: body.role });
  return { user: row };
});

export { _id__patch as default };
//# sourceMappingURL=_id_.patch.mjs.map
