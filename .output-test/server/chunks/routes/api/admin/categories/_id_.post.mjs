import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb, e as badRequest, j as productCategory, n as notFound } from '../../../../nitro/nitro.mjs';
import { u as uniqueHandle } from '../../../../_/handles.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { eq, and, isNull } from 'drizzle-orm';
import { c as categoryInputSchema } from '../../../../_/catalog.mjs';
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

const _id__post = defineValidatedHandler({ params: idParamSchema, body: categoryInputSchema }, async (event, { params, body }) => {
  var _a;
  const actor = await requireAdmin(event);
  const db = useDb();
  const parentId = body.parentId || null;
  for (let cursor = parentId; cursor; ) {
    if (cursor === params.id) throw badRequest("A category cannot be moved inside itself", [{ path: "parentId", message: "Pick another parent" }]);
    const [p] = await db.select({ parentId: productCategory.parentId }).from(productCategory).where(eq(productCategory.id, cursor));
    cursor = (_a = p == null ? void 0 : p.parentId) != null ? _a : null;
  }
  const handle = await uniqueHandle(productCategory, body.handle, body.name, params.id);
  const [row] = await db.update(productCategory).set({ ...body, handle, parentId }).where(and(eq(productCategory.id, params.id), isNull(productCategory.deletedAt))).returning();
  if (!row) throw notFound("Category");
  await audit(event, actor, "category.updated", "category", params.id);
  return { category: row };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
