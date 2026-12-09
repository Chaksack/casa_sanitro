import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../../_/auth.mjs';
import { u as useDb, b as apiKey, n as notFound } from '../../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../../_/audit.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../../_/common.mjs';
import 'zod';
import '../../../../../_/crypto.mjs';
import 'node:crypto';
import '../../../../../_/roles.mjs';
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

const revoke_post = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().update(apiKey).set({ revokedAt: /* @__PURE__ */ new Date(), revokedBy: actor.id }).where(and(eq(apiKey.id, params.id), isNull(apiKey.revokedAt), isNull(apiKey.deletedAt))).returning({ id: apiKey.id, revokedAt: apiKey.revokedAt });
  if (!row) throw notFound("Active API key");
  await audit(event, actor, "api_key.revoked", "api_key", params.id);
  return { apiKey: row };
});

export { revoke_post as default };
//# sourceMappingURL=revoke.post.mjs.map
