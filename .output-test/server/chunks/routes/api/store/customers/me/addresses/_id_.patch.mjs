import { a as defineValidatedHandler } from '../../../../../../_/api.mjs';
import { a as requirePublishableKey, b as requireCustomer } from '../../../../../../_/auth.mjs';
import { d as useTx, P as customerAddress, n as notFound } from '../../../../../../nitro/nitro.mjs';
import { c as clearOtherDefaults } from '../../../../../../_/addresses.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { e as customerAddressSchema } from '../../../../../../_/auth2.mjs';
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

const _id__patch = defineValidatedHandler({ params: idParamSchema, body: customerAddressSchema.partial() }, async (event, { params, body }) => {
  await requirePublishableKey(event);
  const actor = await requireCustomer(event);
  const address = await useTx(async (tx) => {
    const [row] = await tx.update(customerAddress).set(body).where(and(eq(customerAddress.id, params.id), eq(customerAddress.customerId, actor.id), isNull(customerAddress.deletedAt))).returning();
    if (!row) throw notFound("Address");
    await clearOtherDefaults(tx, actor.id, row.id, body);
    return row;
  });
  return { address };
});

export { _id__patch as default };
//# sourceMappingURL=_id_.patch.mjs.map
