import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as uniqueHandle } from '../../../_/handles.mjs';
import { j as productCategory, u as useDb } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { c as categoryInputSchema } from '../../../_/catalog.mjs';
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

const index_post = defineValidatedHandler({ body: categoryInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const handle = await uniqueHandle(productCategory, body.handle, body.name);
  const [row] = await useDb().insert(productCategory).values({ ...body, handle, parentId: body.parentId || null }).returning();
  await audit(event, actor, "category.created", "category", row.id);
  return { category: row };
});

export { index_post as default };
//# sourceMappingURL=index3.post.mjs.map
