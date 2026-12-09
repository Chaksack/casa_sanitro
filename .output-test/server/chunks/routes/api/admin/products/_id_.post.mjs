import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { d as useTx, S as emitEvent, u as useDb } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { p as productInputSchema } from '../../../../_/catalog.mjs';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { g as getProductDetail, s as saveProduct } from '../../../../_/product.mjs';
import 'zod';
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

const _id__post = defineValidatedHandler({ params: idParamSchema, body: productInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  await useTx((tx) => saveProduct(tx, body, params.id));
  await audit(event, actor, "product.updated", "product", params.id);
  await emitEvent("product.updated", { id: params.id });
  return { product: await getProductDetail(useDb(), params.id) };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
