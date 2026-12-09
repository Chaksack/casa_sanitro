import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { a as requirePublishableKey } from '../../../../_/auth.mjs';
import { r as rateLimit } from '../../../../_/rate-limit.mjs';
import { u as useDb, Q as order, n as notFound, a_ as getStoreOrder } from '../../../../nitro/nitro.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { z } from 'zod';
import '../../../../_/crypto.mjs';
import 'node:crypto';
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

const lookup_post = defineValidatedHandler({ body: z.object({ displayId: z.coerce.number().int().positive(), email: z.string().trim().toLowerCase().email() }) }, async (event, { body }) => {
  await requirePublishableKey(event);
  await rateLimit(event, "order-lookup", 30, 300);
  const [row] = await useDb().select({ id: order.id, email: order.email }).from(order).where(and(eq(order.displayId, body.displayId), isNull(order.deletedAt), eq(order.isDraft, false)));
  if (!row || row.email.toLowerCase() !== body.email) throw notFound("Order");
  return { order: await getStoreOrder(useDb(), row.id) };
});

export { lookup_post as default };
//# sourceMappingURL=lookup.post.mjs.map
