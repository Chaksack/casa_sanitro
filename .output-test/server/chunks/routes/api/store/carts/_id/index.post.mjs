import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { s as storeCart } from '../../../../../_/store2.mjs';
import { u as useDb } from '../../../../../nitro/nitro.mjs';
import { i as idParamSchema } from '../../../../../_/common.mjs';
import { l as lineItemCreateSchema } from '../../../../../_/store.mjs';
import { b as addLineItem, p as publicCart, g as getCartView } from '../../../../../_/cart.mjs';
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

const index_post = defineValidatedHandler({ params: idParamSchema, body: lineItemCreateSchema }, async (event, { params, body }) => {
  const cart = await storeCart(event, params.id);
  await addLineItem(useDb(), cart, body.variantId, body.quantity);
  return { cart: publicCart(await getCartView(useDb(), params.id)) };
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map
