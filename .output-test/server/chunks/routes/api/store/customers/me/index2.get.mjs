import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { a as requirePublishableKey, b as requireCustomer } from '../../../../../_/auth.mjs';
import { b0 as listCustomerOrders, u as useDb } from '../../../../../nitro/nitro.mjs';
import { l as listQuerySchema } from '../../../../../_/common.mjs';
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

const index_get = defineValidatedHandler({ query: listQuerySchema }, async (event, { query }) => {
  await requirePublishableKey(event);
  const customer = await requireCustomer(event);
  return { data: await listCustomerOrders(useDb(), customer.id, query.limit, query.offset) };
});

export { index_get as default };
//# sourceMappingURL=index2.get.mjs.map
