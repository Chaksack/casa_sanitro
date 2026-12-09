import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as rateLimit } from '../../../../_/rate-limit.mjs';
import { u as useDb, aA as invite, a as apiError } from '../../../../nitro/nitro.mjs';
import { s as sha256 } from '../../../../_/crypto.mjs';
import { and, eq, isNull, gt } from 'drizzle-orm';
import { z } from 'zod';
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

const lookup_get = defineValidatedHandler({ query: z.object({ token: z.string().min(20).max(200) }) }, async (event, { query }) => {
  await rateLimit(event, "invite-lookup", 30, 300);
  const [row] = await useDb().select({ email: invite.email, role: invite.role }).from(invite).where(and(eq(invite.tokenHash, sha256(query.token)), isNull(invite.acceptedAt), isNull(invite.deletedAt), gt(invite.expiresAt, /* @__PURE__ */ new Date())));
  if (!row) throw apiError(404, "invite_invalid", "This invite is invalid or has expired");
  return { invite: row };
});

export { lookup_get as default };
//# sourceMappingURL=lookup.get.mjs.map
