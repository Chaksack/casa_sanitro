import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as uniqueHandle } from '../../../_/handles.mjs';
import { l as productCollection, u as useDb } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { a as collectionInputSchema } from '../../../_/catalog.mjs';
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

const index_post = defineValidatedHandler({ body: collectionInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const handle = await uniqueHandle(productCollection, body.handle, body.title);
  const [row] = await useDb().insert(productCollection).values({ ...body, handle }).returning();
  await audit(event, actor, "collection.created", "collection", row.id);
  return { collection: row };
});

export { index_post as default };
//# sourceMappingURL=index4.post.mjs.map
