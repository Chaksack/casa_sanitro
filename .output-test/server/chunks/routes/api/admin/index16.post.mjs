import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, aL as returnReason } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { z } from 'zod';
import '../../../_/crypto.mjs';
import 'node:crypto';
import 'drizzle-orm';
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

const index_post = defineValidatedHandler({ body: z.object({ label: z.string().trim().min(1).max(100), description: z.string().trim().max(500).nullish() }) }, async (event, { body }) => {
  var _a;
  const actor = await requireAdmin(event, "admin");
  const value = body.label.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  const [row] = await useDb().insert(returnReason).values({ value, label: body.label, description: (_a = body.description) != null ? _a : null }).onConflictDoUpdate({ target: returnReason.value, set: { label: body.label, deletedAt: null } }).returning();
  await audit(event, actor, "return_reason.created", "return_reason", row.id);
  return { reason: row };
});

export { index_post as default };
//# sourceMappingURL=index16.post.mjs.map
