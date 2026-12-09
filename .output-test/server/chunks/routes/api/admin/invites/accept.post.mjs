import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as rateLimit } from '../../../../_/rate-limit.mjs';
import { h as hashPassword } from '../../../../_/password2.mjs';
import { d as useTx, aA as invite, a as apiError, h as user, c as conflict } from '../../../../nitro/nitro.mjs';
import { s as sha256 } from '../../../../_/crypto.mjs';
import { f as fullName, s as setSessionActor } from '../../../../_/auth.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { and, eq, isNull, gt } from 'drizzle-orm';
import { i as inviteAcceptSchema } from '../../../../_/auth2.mjs';
import 'zod';
import '@adonisjs/hash';
import '@adonisjs/hash/drivers/scrypt';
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
import 'node:crypto';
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
import '../../../../_/roles.mjs';
import '../../../../_/common.mjs';

const accept_post = defineValidatedHandler({ body: inviteAcceptSchema }, async (event, { body }) => {
  await rateLimit(event, "invite-accept", 10, 300);
  const passwordHash = await hashPassword(body.password);
  const created = await useTx(async (tx) => {
    const [inv] = await tx.update(invite).set({ acceptedAt: /* @__PURE__ */ new Date() }).where(and(eq(invite.tokenHash, sha256(body.token)), isNull(invite.acceptedAt), isNull(invite.deletedAt), gt(invite.expiresAt, /* @__PURE__ */ new Date()))).returning();
    if (!inv) throw apiError(404, "invite_invalid", "This invite is invalid or has expired");
    const [existing] = await tx.select({ id: user.id }).from(user).where(eq(user.email, inv.email));
    if (existing) throw conflict("A user with this email already exists");
    const [u] = await tx.insert(user).values({ email: inv.email, firstName: body.firstName, lastName: body.lastName, role: inv.role, passwordHash, lastLoginAt: /* @__PURE__ */ new Date() }).returning();
    return u;
  });
  const admin = { id: created.id, email: created.email, name: fullName(created.firstName, created.lastName), role: created.role };
  await setSessionActor(event, "admin", admin);
  await audit(event, { type: "user", ...admin }, "invite.accepted", "user", created.id);
  return { user: admin };
});

export { accept_post as default };
//# sourceMappingURL=accept.post.mjs.map
