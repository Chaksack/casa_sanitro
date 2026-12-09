import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { d as useTx, S as emitEvent, u as useDb } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { p as productInputSchema } from '../../../_/catalog.mjs';
import { g as getProductDetail, s as saveProduct } from '../../../_/product.mjs';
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

const index_post = defineValidatedHandler({ body: productInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const { id } = await useTx((tx) => saveProduct(tx, body));
  await audit(event, actor, "product.created", "product", id, { title: body.title });
  await emitEvent("product.created", { id });
  return { product: await getProductDetail(useDb(), id) };
});

export { index_post as default };
//# sourceMappingURL=index13.post.mjs.map
