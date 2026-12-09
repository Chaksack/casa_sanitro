import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { d as useTx, l as productCollection, n as notFound, m as product } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { sql, and, eq, isNull } from 'drizzle-orm';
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

const _id__delete = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  await useTx(async (tx) => {
    const [row] = await tx.update(productCollection).set({ deletedAt: /* @__PURE__ */ new Date(), handle: sql`${productCollection.handle} || '-deleted-' || ${productCollection.id}` }).where(and(eq(productCollection.id, params.id), isNull(productCollection.deletedAt))).returning({ id: productCollection.id });
    if (!row) throw notFound("Collection");
    await tx.update(product).set({ collectionId: null }).where(eq(product.collectionId, params.id));
  });
  await audit(event, actor, "collection.deleted", "collection", params.id);
  return { id: params.id, deleted: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
