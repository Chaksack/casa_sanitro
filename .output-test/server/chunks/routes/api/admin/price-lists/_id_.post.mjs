import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { d as useTx, u as useDb, ac as priceList, n as notFound, v as priceListCustomerGroup } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { p as priceListInputSchema } from '../../../../_/marketing.mjs';
import { g as getPriceList } from '../../../../_/promotion-admin.mjs';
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

const _id__post = defineValidatedHandler({ params: idParamSchema, body: priceListInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  const { customerGroupIds, ...fields } = body;
  await useTx(async (tx) => {
    const [row] = await tx.update(priceList).set(fields).where(and(eq(priceList.id, params.id), isNull(priceList.deletedAt))).returning({ id: priceList.id });
    if (!row) throw notFound("Price list");
    await tx.delete(priceListCustomerGroup).where(eq(priceListCustomerGroup.priceListId, params.id));
    if (customerGroupIds.length) await tx.insert(priceListCustomerGroup).values(customerGroupIds.map((customerGroupId) => ({ priceListId: params.id, customerGroupId })));
  });
  await audit(event, actor, "price_list.updated", "price_list", params.id, { status: body.status });
  return { priceList: await getPriceList(useDb(), params.id) };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
