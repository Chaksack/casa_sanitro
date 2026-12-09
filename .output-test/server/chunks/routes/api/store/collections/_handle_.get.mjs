import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { a as requirePublishableKey } from '../../../../_/auth.mjs';
import { u as useDb, l as productCollection, n as notFound } from '../../../../nitro/nitro.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { z } from 'zod';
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

const _handle__get = defineValidatedHandler({ params: z.object({ handle: z.string().min(1).max(160) }) }, async (event, { params }) => {
  await requirePublishableKey(event);
  const [row] = await useDb().select({ id: productCollection.id, title: productCollection.title, handle: productCollection.handle, description: productCollection.description, thumbnail: productCollection.thumbnail }).from(productCollection).where(and(eq(productCollection.handle, params.handle), isNull(productCollection.deletedAt)));
  if (!row) throw notFound("Collection");
  return { collection: row };
});

export { _handle__get as default };
//# sourceMappingURL=_handle_.get.mjs.map
