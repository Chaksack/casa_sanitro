import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { d as useTx } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { z } from 'zod';
import { e as emailSchema, a as addressSchema } from '../../../_/common.mjs';
import { a as createDraftOrder } from '../../../_/draft-order.mjs';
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
import '../../../_/cart.mjs';
import '../../../_/totals.mjs';
import '../../../_/inventory.mjs';

const schema = z.object({
  email: emailSchema,
  regionId: z.string().min(1),
  salesChannelId: z.string().nullish(),
  items: z.array(z.object({ variantId: z.string(), quantity: z.number().int().min(1).max(1e3), unitPrice: z.number().int().min(0).nullish() })).min(1).max(100),
  shippingOptionId: z.string().nullish(),
  shippingAmount: z.number().int().min(0).nullish(),
  shippingAddress: addressSchema.nullish(),
  note: z.string().trim().max(500).nullish()
});
const index_post = defineValidatedHandler({ body: schema }, async (event, { body }) => {
  var _a;
  const actor = await requireAdmin(event);
  const name = actor.type === "user" ? (_a = actor.name) != null ? _a : actor.email : "API key";
  const draft = await useTx((tx) => createDraftOrder(tx, body, { id: actor.id, name }));
  await audit(event, actor, "draft_order.created", "order", draft.id);
  return { draftOrder: draft };
});

export { index_post as default };
//# sourceMappingURL=index7.post.mjs.map
