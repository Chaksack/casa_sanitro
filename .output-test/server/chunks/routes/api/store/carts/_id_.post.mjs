import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { s as storeCart, r as resolveRegion } from '../../../../_/store2.mjs';
import { u as useDb, a9 as cart, a6 as cartShippingMethod } from '../../../../nitro/nitro.mjs';
import { g as getCustomer } from '../../../../_/auth.mjs';
import { eq } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { a as cartUpdateSchema } from '../../../../_/store.mjs';
import { a as assertOpen, r as repriceCart, p as publicCart, g as getCartView } from '../../../../_/cart.mjs';
import 'zod';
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
import 'node:crypto';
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
import '../../../../_/crypto.mjs';
import '../../../../_/roles.mjs';
import '../../../../_/totals.mjs';

const _id__post = defineValidatedHandler({ params: idParamSchema, body: cartUpdateSchema }, async (event, { params, body }) => {
  var _a, _b;
  const current = await storeCart(event, params.id);
  assertOpen(current);
  const db = useDb();
  const patch = {};
  if (body.email !== void 0) patch.email = body.email;
  if (body.shippingAddress !== void 0) patch.shippingAddress = body.shippingAddress;
  if (body.billingAddress !== void 0) patch.billingAddress = body.billingAddress;
  let removed = [];
  const regionChanged = body.regionId && body.regionId !== current.regionId;
  if (regionChanged) {
    const region = await resolveRegion(body.regionId);
    patch.regionId = region.id;
    patch.currencyCode = region.currencyCode;
  }
  const customer = await getCustomer(event);
  if (customer && !current.customerId) {
    patch.customerId = customer.id;
    (_b = patch.email) != null ? _b : patch.email = (_a = current.email) != null ? _a : customer.email;
  }
  const [updated] = await db.update(cart).set(patch).where(eq(cart.id, params.id)).returning();
  if (regionChanged || patch.customerId) {
    removed = await repriceCart(db, updated);
    if (regionChanged) await db.delete(cartShippingMethod).where(eq(cartShippingMethod.cartId, params.id));
  }
  return { cart: publicCart(await getCartView(db, params.id)), removedItems: removed };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
