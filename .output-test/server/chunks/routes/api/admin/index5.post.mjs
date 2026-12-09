import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, t as customerGroup, c as conflict } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { g as groupInputSchema } from '../../../_/marketing.mjs';
import 'zod';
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
import '../../../_/common.mjs';

const index_post = defineValidatedHandler({ body: groupInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const [row] = await useDb().insert(customerGroup).values(body).onConflictDoNothing().returning();
  if (!row) throw conflict("A group with this name already exists");
  await audit(event, actor, "customer_group.created", "customer_group", row.id);
  return { group: row };
});

export { index_post as default };
//# sourceMappingURL=index5.post.mjs.map
