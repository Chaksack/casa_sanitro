import { a as defineValidatedHandler } from '../../../../../../_/api.mjs';
import { a as requirePublishableKey, b as requireCustomer } from '../../../../../../_/auth.mjs';
import { u as useDb, P as customerAddress, n as notFound } from '../../../../../../nitro/nitro.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../../../_/common.mjs';
import 'zod';
import '../../../../../../_/crypto.mjs';
import 'node:crypto';
import '../../../../../../_/roles.mjs';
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
  await requirePublishableKey(event);
  const actor = await requireCustomer(event);
  const [row] = await useDb().update(customerAddress).set({ deletedAt: /* @__PURE__ */ new Date() }).where(and(eq(customerAddress.id, params.id), eq(customerAddress.customerId, actor.id), isNull(customerAddress.deletedAt))).returning({ id: customerAddress.id });
  if (!row) throw notFound("Address");
  return { id: params.id, deleted: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
