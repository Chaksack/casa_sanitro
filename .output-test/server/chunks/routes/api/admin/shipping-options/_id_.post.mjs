import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { d as useTx, a0 as shippingOption, n as notFound, a1 as shippingOptionPrice } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { b as shippingOptionInputSchema } from '../../../../_/fulfillment.mjs';
import 'zod';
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

const _id__post = defineValidatedHandler({ params: idParamSchema, body: shippingOptionInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const { prices, ...fields } = body;
  const option = await useTx(async (tx) => {
    const [row] = await tx.update(shippingOption).set(fields).where(and(eq(shippingOption.id, params.id), isNull(shippingOption.deletedAt))).returning();
    if (!row) throw notFound("Shipping option");
    await tx.delete(shippingOptionPrice).where(eq(shippingOptionPrice.shippingOptionId, params.id));
    if (prices.length) await tx.insert(shippingOptionPrice).values(prices.map((p) => ({ ...p, regionId: p.regionId || null, shippingOptionId: params.id })));
    return row;
  });
  await audit(event, actor, "shipping_option.updated", "shipping_option", params.id);
  return { shippingOption: option };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
