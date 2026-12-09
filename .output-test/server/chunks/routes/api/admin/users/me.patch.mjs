import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin, f as fullName, s as setSessionActor } from '../../../../_/auth.mjs';
import { a as apiError, u as useDb, h as user } from '../../../../nitro/nitro.mjs';
import { r as rateLimit } from '../../../../_/rate-limit.mjs';
import { v as verifyPassword, h as hashPassword } from '../../../../_/password2.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { eq } from 'drizzle-orm';
import { p as profileUpdateSchema } from '../../../../_/auth2.mjs';
import 'zod';
import '../../../../_/crypto.mjs';
import 'node:crypto';
import '../../../../_/roles.mjs';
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
import '@adonisjs/hash';
import '@adonisjs/hash/drivers/scrypt';
import '../../../../_/common.mjs';

const me_patch = defineValidatedHandler({ body: profileUpdateSchema }, async (event, { body }) => {
  var _a;
  const actor = await requireAdmin(event);
  if (actor.type !== "user") throw apiError(403, "forbidden", "API keys have no profile");
  const db = useDb();
  const patch = { firstName: body.firstName, lastName: body.lastName };
  if (body.newPassword) {
    await rateLimit(event, "password-change", 5, 900, actor.id);
    const [row2] = await db.select({ passwordHash: user.passwordHash }).from(user).where(eq(user.id, actor.id));
    if (!row2 || !await verifyPassword(row2.passwordHash, (_a = body.currentPassword) != null ? _a : "")) {
      throw apiError(400, "invalid_password", "Current password is incorrect", [{ path: "currentPassword", message: "Current password is incorrect" }]);
    }
    patch.passwordHash = await hashPassword(body.newPassword);
  }
  const [row] = await db.update(user).set(patch).where(eq(user.id, actor.id)).returning({ id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role });
  const admin = { id: row.id, email: row.email, name: fullName(row.firstName, row.lastName), role: row.role };
  await setSessionActor(event, "admin", admin);
  if (body.newPassword) await audit(event, actor, "user.password_changed", "user", actor.id);
  return { user: admin };
});

export { me_patch as default };
//# sourceMappingURL=me.patch.mjs.map
