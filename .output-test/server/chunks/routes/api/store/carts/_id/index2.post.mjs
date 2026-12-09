import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { r as rateLimit } from '../../../../../_/rate-limit.mjs';
import { s as storeCart } from '../../../../../_/store2.mjs';
import { u as useDb } from '../../../../../nitro/nitro.mjs';
import { i as idParamSchema } from '../../../../../_/common.mjs';
import { p as promoCodeSchema } from '../../../../../_/store.mjs';
import { p as publicCart, e as addPromotionCode } from '../../../../../_/cart.mjs';
import 'zod';
import 'drizzle-orm';
import '../../../../../_/auth.mjs';
import '../../../../../_/crypto.mjs';
import 'node:crypto';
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

const index_post = defineValidatedHandler({ params: idParamSchema, body: promoCodeSchema }, async (event, { params, body }) => {
  await rateLimit(event, "promo-code", 20, 300);
  const cart = await storeCart(event, params.id);
  return { cart: publicCart(await addPromotionCode(useDb(), cart, body.code)) };
});

export { index_post as default };
//# sourceMappingURL=index2.post.mjs.map
