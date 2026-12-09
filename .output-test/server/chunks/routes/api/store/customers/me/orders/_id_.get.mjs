import { a as defineValidatedHandler } from '../../../../../../_/api.mjs';
import { a as requirePublishableKey, b as requireCustomer } from '../../../../../../_/auth.mjs';
import { i as isOrderOwner } from '../../../../../../_/orders.mjs';
import { n as notFound, a_ as getStoreOrder, u as useDb } from '../../../../../../nitro/nitro.mjs';
import { i as idParamSchema } from '../../../../../../_/common.mjs';
import 'zod';
import '../../../../../../_/crypto.mjs';
import 'node:crypto';
import 'drizzle-orm';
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

const _id__get = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requirePublishableKey(event);
  const customer = await requireCustomer(event);
  if (!await isOrderOwner(params.id, customer.id)) throw notFound("Order");
  return { order: await getStoreOrder(useDb(), params.id) };
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
