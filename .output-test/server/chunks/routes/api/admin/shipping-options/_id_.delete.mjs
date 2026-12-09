import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb, a0 as shippingOption, n as notFound } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { and, eq, isNull } from 'drizzle-orm';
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
  const [row] = await useDb().update(shippingOption).set({ deletedAt: /* @__PURE__ */ new Date() }).where(and(eq(shippingOption.id, params.id), isNull(shippingOption.deletedAt))).returning({ id: shippingOption.id });
  if (!row) throw notFound("Shipping option");
  await audit(event, actor, "shipping_option.deleted", "shipping_option", params.id);
  return { id: params.id, deleted: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
