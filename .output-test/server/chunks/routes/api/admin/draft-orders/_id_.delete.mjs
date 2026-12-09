import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb, Q as order, n as notFound } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { and, eq } from 'drizzle-orm';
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
  const actor = await requireAdmin(event);
  const [row] = await useDb().delete(order).where(and(eq(order.id, params.id), eq(order.isDraft, true))).returning({ id: order.id });
  if (!row) throw notFound("Draft order");
  await audit(event, actor, "draft_order.deleted", "order", params.id);
  return { id: params.id, deleted: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
