import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { a as requirePublishableKey, b as requireCustomer } from '../../../../../_/auth.mjs';
import { d as useTx, P as customerAddress } from '../../../../../nitro/nitro.mjs';
import { c as clearOtherDefaults } from '../../../../../_/addresses.mjs';
import { e as customerAddressSchema } from '../../../../../_/auth2.mjs';
import 'zod';
import '../../../../../_/crypto.mjs';
import 'node:crypto';
import 'drizzle-orm';
import '../../../../../_/roles.mjs';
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
import '../../../../../_/common.mjs';

const index_post = defineValidatedHandler({ body: customerAddressSchema }, async (event, { body }) => {
  await requirePublishableKey(event);
  const actor = await requireCustomer(event);
  const address = await useTx(async (tx) => {
    const [row] = await tx.insert(customerAddress).values({ ...body, customerId: actor.id }).returning();
    await clearOtherDefaults(tx, actor.id, row.id, body);
    return row;
  });
  return { address };
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map
