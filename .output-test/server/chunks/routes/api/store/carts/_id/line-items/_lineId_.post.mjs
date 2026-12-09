import { a as defineValidatedHandler } from '../../../../../../_/api.mjs';
import { s as storeCart } from '../../../../../../_/store2.mjs';
import { u as useDb } from '../../../../../../nitro/nitro.mjs';
import { z } from 'zod';
import { b as lineItemUpdateSchema } from '../../../../../../_/store.mjs';
import { u as updateLineItem, p as publicCart, g as getCartView } from '../../../../../../_/cart.mjs';
import '../../../../../../_/auth.mjs';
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
import '../../../../../../_/common.mjs';
import '../../../../../../_/totals.mjs';

const _lineId__post = defineValidatedHandler({ params: z.object({ id: z.string(), lineId: z.string() }), body: lineItemUpdateSchema }, async (event, { params, body }) => {
  const cart = await storeCart(event, params.id);
  await updateLineItem(useDb(), cart, params.lineId, body.quantity);
  return { cart: publicCart(await getCartView(useDb(), params.id)) };
});

export { _lineId__post as default };
//# sourceMappingURL=_lineId_.post.mjs.map
