import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../../_/auth.mjs';
import { d as useTx, S as emitEvent } from '../../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../../_/audit.mjs';
import { z } from 'zod';
import { c as convertDraftOrder } from '../../../../../_/draft-order.mjs';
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
import '../../../../../_/cart.mjs';
import '../../../../../_/totals.mjs';
import '../../../../../_/inventory.mjs';

const convert_post = defineValidatedHandler({ params: z.object({ id: z.string() }), body: z.object({ paid: z.boolean().default(false) }) }, async (event, { params, body }) => {
  var _a;
  const actor = await requireAdmin(event);
  const name = actor.type === "user" ? (_a = actor.name) != null ? _a : actor.email : "API key";
  const order = await useTx((tx) => convertDraftOrder(tx, params.id, body.paid, { id: actor.id, name }));
  await audit(event, actor, "draft_order.converted", "order", params.id, { paid: body.paid });
  await emitEvent("order.placed", order);
  return { order };
});

export { convert_post as default };
//# sourceMappingURL=convert.post.mjs.map
