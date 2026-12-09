import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, ak as productTag } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { v as valueInputSchema } from '../../../_/catalog.mjs';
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

const index_post = defineValidatedHandler({ body: valueInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const [row] = await useDb().insert(productTag).values({ value: body.value }).onConflictDoUpdate({ target: productTag.value, set: { deletedAt: null } }).returning({ id: productTag.id, value: productTag.value });
  await audit(event, actor, "productTag.created", "productTag", row.id);
  return { data: row };
});

export { index_post as default };
//# sourceMappingURL=index11.post.mjs.map
