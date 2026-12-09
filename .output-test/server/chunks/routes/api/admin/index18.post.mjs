import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { d as useTx, a0 as shippingOption, a1 as shippingOptionPrice } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { b as shippingOptionInputSchema } from '../../../_/fulfillment.mjs';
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

const index_post = defineValidatedHandler({ body: shippingOptionInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  const { prices, ...fields } = body;
  const option = await useTx(async (tx) => {
    const [row] = await tx.insert(shippingOption).values(fields).returning();
    if (prices.length) await tx.insert(shippingOptionPrice).values(prices.map((p) => ({ ...p, regionId: p.regionId || null, shippingOptionId: row.id })));
    return row;
  });
  await audit(event, actor, "shipping_option.created", "shipping_option", option.id);
  return { shippingOption: option };
});

export { index_post as default };
//# sourceMappingURL=index18.post.mjs.map
