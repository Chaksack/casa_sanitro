import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { c as conflict, u as useDb, h as user, n as notFound, a as apiError } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { and, eq, isNull } from 'drizzle-orm';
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

const _id__delete = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  if (actor.id === params.id) throw conflict("You can't remove yourself");
  const db = useDb();
  const [target] = await db.select({ role: user.role }).from(user).where(and(eq(user.id, params.id), isNull(user.deletedAt)));
  if (!target) throw notFound("User");
  if (!canAssignRole(actor.role, target.role)) throw apiError(403, "forbidden", `You can't remove a ${target.role}`);
  await db.update(user).set({ deletedAt: /* @__PURE__ */ new Date(), email: `deleted+${params.id}@kola.invalid` }).where(eq(user.id, params.id));
  await audit(event, actor, "user.deleted", "user", params.id);
  return { id: params.id, deleted: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
