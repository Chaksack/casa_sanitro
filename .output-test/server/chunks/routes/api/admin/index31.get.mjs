import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, R as store, n as notFound, at as storeCurrency, q as currency } from '../../../nitro/nitro.mjs';
import { isNull, eq, asc } from 'drizzle-orm';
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

const index_get = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const db = useDb();
  const [row] = await db.select().from(store).where(isNull(store.deletedAt)).limit(1);
  if (!row) throw notFound("Store");
  const currencies = await db.select({ code: currency.code, name: currency.name, symbol: currency.symbol, decimals: currency.decimals, isDefault: storeCurrency.isDefault }).from(storeCurrency).innerJoin(currency, eq(currency.code, storeCurrency.currencyCode)).where(eq(storeCurrency.storeId, row.id)).orderBy(asc(currency.code));
  return { store: { ...row, currencies } };
});

export { index_get as default };
//# sourceMappingURL=index31.get.mjs.map
