import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { d as useTx, R as store, n as notFound, q as currency, e as badRequest, at as storeCurrency } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { isNull, eq } from 'drizzle-orm';
import { a as storeUpdateSchema } from '../../../_/region.mjs';
import 'zod';
import '../../../_/crypto.mjs';
import 'node:crypto';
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
import '../../../_/countries.mjs';

const index_post = defineValidatedHandler({ body: storeUpdateSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  const currencies = [.../* @__PURE__ */ new Set([...body.currencies, body.defaultCurrencyCode])];
  await useTx(async (tx) => {
    const [row] = await tx.select({ id: store.id }).from(store).where(isNull(store.deletedAt)).limit(1);
    if (!row) throw notFound("Store");
    const known = await tx.select({ code: currency.code }).from(currency);
    const unknown = currencies.filter((c) => !known.some((k) => k.code === c));
    if (unknown.length) throw badRequest(`Unknown currency: ${unknown.join(", ")}`);
    await tx.update(store).set({
      name: body.name,
      defaultCurrencyCode: body.defaultCurrencyCode,
      defaultRegionId: body.defaultRegionId || null,
      defaultLocationId: body.defaultLocationId || null,
      defaultSalesChannelId: body.defaultSalesChannelId || null
    }).where(eq(store.id, row.id));
    await tx.delete(storeCurrency).where(eq(storeCurrency.storeId, row.id));
    await tx.insert(storeCurrency).values(currencies.map((c) => ({ storeId: row.id, currencyCode: c, isDefault: c === body.defaultCurrencyCode })));
  });
  await audit(event, actor, "store.updated", "store", null);
  return { ok: true };
});

export { index_post as default };
//# sourceMappingURL=index21.post.mjs.map
