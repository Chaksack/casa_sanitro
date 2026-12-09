import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { d as useTx, ac as priceList, v as priceListCustomerGroup } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { p as priceListInputSchema } from '../../../_/marketing.mjs';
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

const index_post = defineValidatedHandler({ body: priceListInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const { customerGroupIds, ...fields } = body;
  const row = await useTx(async (tx) => {
    const [pl] = await tx.insert(priceList).values(fields).returning();
    if (customerGroupIds.length) await tx.insert(priceListCustomerGroup).values(customerGroupIds.map((customerGroupId) => ({ priceListId: pl.id, customerGroupId })));
    return pl;
  });
  await audit(event, actor, "price_list.created", "price_list", row.id);
  return { priceList: row };
});

export { index_post as default };
//# sourceMappingURL=index10.post.mjs.map
