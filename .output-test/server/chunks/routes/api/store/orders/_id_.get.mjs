import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { a as requirePublishableKey, g as getCustomer } from '../../../../_/auth.mjs';
import { r as rateLimit } from '../../../../_/rate-limit.mjs';
import { a_ as getStoreOrder, u as useDb, n as notFound } from '../../../../nitro/nitro.mjs';
import { i as isOrderOwner } from '../../../../_/orders.mjs';
import { z } from 'zod';
import '../../../../_/crypto.mjs';
import 'node:crypto';
import 'drizzle-orm';
import '../../../../_/roles.mjs';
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

const _id__get = defineValidatedHandler({ params: z.object({ id: z.string().min(1).max(64) }), query: z.object({ email: z.string().trim().toLowerCase().max(254).optional() }) }, async (event, { params, query }) => {
  await requirePublishableKey(event);
  await rateLimit(event, "order-lookup", 30, 300);
  const order = await getStoreOrder(useDb(), params.id).catch(() => null);
  const customer = await getCustomer(event);
  const owns = order && customer && await isOrderOwner(order.id, customer.id);
  if (!order || !owns && order.email.toLowerCase() !== query.email) throw notFound("Order");
  return { order };
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
