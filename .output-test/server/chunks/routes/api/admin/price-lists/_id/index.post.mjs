import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../../_/auth.mjs';
import { d as useTx, u as useDb, ac as priceList, n as notFound } from '../../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../../_/audit.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../../_/common.mjs';
import { h as priceListPricesSchema } from '../../../../../_/marketing.mjs';
import { g as getPriceList, s as setPriceListPrices } from '../../../../../_/promotion-admin.mjs';
import 'zod';
import '../../../../../_/crypto.mjs';
import 'node:crypto';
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

const index_post = defineValidatedHandler({ params: idParamSchema, body: priceListPricesSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  await useTx(async (tx) => {
    const [pl] = await tx.select({ id: priceList.id }).from(priceList).where(and(eq(priceList.id, params.id), isNull(priceList.deletedAt)));
    if (!pl) throw notFound("Price list");
    await setPriceListPrices(tx, params.id, body.prices, body.replaceVariants);
  });
  await audit(event, actor, "price_list.prices_set", "price_list", params.id, { count: body.prices.length });
  return { priceList: await getPriceList(useDb(), params.id) };
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map
