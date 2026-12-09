import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as uniqueHandle } from '../../../../_/handles.mjs';
import { l as productCollection, u as useDb, n as notFound } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { a as collectionInputSchema } from '../../../../_/catalog.mjs';
import { i as idParamSchema } from '../../../../_/common.mjs';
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

const _id__post = defineValidatedHandler({ params: idParamSchema, body: collectionInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  const handle = await uniqueHandle(productCollection, body.handle, body.title, params.id);
  const [row] = await useDb().update(productCollection).set({ ...body, handle }).where(and(eq(productCollection.id, params.id), isNull(productCollection.deletedAt))).returning();
  if (!row) throw notFound("Collection");
  await audit(event, actor, "collection.updated", "collection", params.id);
  return { collection: row };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
