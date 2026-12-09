import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { a as apiError, u as useDb, h as user, c as conflict, aA as invite, ay as useServerConfig, aB as sendEmail, aC as inviteEmail, S as emitEvent } from '../../../nitro/nitro.mjs';
import { r as randomToken, s as sha256 } from '../../../_/crypto.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { c as inviteCreateSchema } from '../../../_/auth2.mjs';
import { c as canAssignRole } from '../../../_/roles.mjs';
import 'zod';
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
import '../../../_/common.mjs';

const INVITE_TTL_DAYS = 7;
const index_post = defineValidatedHandler({ body: inviteCreateSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  if (!canAssignRole(actor.role, body.role)) throw apiError(403, "forbidden", `You can't invite a ${body.role}`);
  const db = useDb();
  const [existing] = await db.select({ id: user.id }).from(user).where(and(eq(user.email, body.email), isNull(user.deletedAt)));
  if (existing) throw conflict("A user with this email already exists");
  const token = randomToken("inv_", 32);
  const [row] = await db.insert(invite).values({
    email: body.email,
    role: body.role,
    tokenHash: sha256(token),
    invitedBy: actor.id,
    expiresAt: new Date(Date.now() + INVITE_TTL_DAYS * 864e5)
  }).returning({ id: invite.id, email: invite.email, role: invite.role, expiresAt: invite.expiresAt });
  const url = `${useServerConfig().storeUrl}/admin/invite?token=${encodeURIComponent(token)}`;
  await audit(event, actor, "invite.created", "invite", row.id, { email: body.email, role: body.role });
  await sendEmail("invite", inviteEmail({ email: body.email, role: body.role, url }), row.id);
  await emitEvent("invite.created", { id: row.id, email: body.email, role: body.role });
  return { invite: row, url };
});

export { index_post as default };
//# sourceMappingURL=index9.post.mjs.map
