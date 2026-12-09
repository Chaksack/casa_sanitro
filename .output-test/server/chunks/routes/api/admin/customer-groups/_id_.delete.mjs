import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { d as useTx, t as customerGroup, n as notFound, v as priceListCustomerGroup } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { eq } from 'drizzle-orm';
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
    const [row] = await tx.delete(customerGroup).where(eq(customerGroup.id, params.id)).returning({ id: customerGroup.id });
    if (!row) throw notFound("Customer group");
    await tx.delete(priceListCustomerGroup).where(eq(priceListCustomerGroup.customerGroupId, params.id));
  });
  await audit(event, actor, "customer_group.deleted", "customer_group", params.id);
  return { id: params.id, deleted: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
