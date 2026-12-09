import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { s as storeCart } from '../../../../../_/store2.mjs';
import { u as useDb } from '../../../../../nitro/nitro.mjs';
import { i as idParamSchema } from '../../../../../_/common.mjs';
import { g as getCartView } from '../../../../../_/cart.mjs';
import { l as listShippingOptions } from '../../../../../_/checkout2.mjs';
import 'zod';
import '../../../../../_/auth.mjs';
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
import '../../../../../_/totals.mjs';
import '../../../../../_/inventory.mjs';

const shippingOptions_get = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await storeCart(event, params.id);
  const view = await getCartView(useDb(), params.id);
  return { data: await listShippingOptions(useDb(), view) };
});

export { shippingOptions_get as default };
//# sourceMappingURL=shipping-options.get.mjs.map
