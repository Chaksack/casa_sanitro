import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { a as requirePublishableKey, g as getCustomer } from '../../../_/auth.mjs';
import { r as rateLimit } from '../../../_/rate-limit.mjs';
import { r as resolveRegion } from '../../../_/store2.mjs';
import { u as useDb, a9 as cart } from '../../../nitro/nitro.mjs';
import { c as cartCreateSchema } from '../../../_/store.mjs';
import { C as CART_TTL_DAYS, p as publicCart, g as getCartView } from '../../../_/cart.mjs';
import 'zod';
import '../../../_/crypto.mjs';
import 'node:crypto';
import 'drizzle-orm';
import '../../../_/roles.mjs';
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
import '../../../_/common.mjs';
import '../../../_/totals.mjs';

const index_post = defineValidatedHandler({ body: cartCreateSchema }, async (event, { body }) => {
  var _a, _b, _c;
  const { salesChannelIds } = await requirePublishableKey(event);
  await rateLimit(event, "cart-create", 60, 600);
  const region = await resolveRegion(body.regionId);
  const customer = await getCustomer(event);
  const [row] = await useDb().insert(cart).values({
    regionId: region.id,
    currencyCode: region.currencyCode,
    salesChannelId: salesChannelIds[0],
    customerId: (_a = customer == null ? void 0 : customer.id) != null ? _a : null,
    email: (_c = (_b = body.email) != null ? _b : customer == null ? void 0 : customer.email) != null ? _c : null,
    expiresAt: new Date(Date.now() + CART_TTL_DAYS * 864e5)
  }).returning({ id: cart.id });
  return { cart: publicCart(await getCartView(useDb(), row.id)) };
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map
