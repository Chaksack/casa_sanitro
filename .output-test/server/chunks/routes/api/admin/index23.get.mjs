import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, r as region, o as regionCountry, aP as regionPaymentProvider, $ as taxRate } from '../../../nitro/nitro.mjs';
import { isNull, asc, inArray } from 'drizzle-orm';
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
  const regions = await db.select().from(region).where(isNull(region.deletedAt)).orderBy(asc(region.createdAt));
  const ids = regions.map((r) => r.id);
  if (!ids.length) return { data: [] };
  const [countries, providers, rates] = await Promise.all([
    db.select().from(regionCountry).where(inArray(regionCountry.regionId, ids)).orderBy(asc(regionCountry.name)),
    db.select().from(regionPaymentProvider).where(inArray(regionPaymentProvider.regionId, ids)),
    db.select().from(taxRate).where(inArray(taxRate.regionId, ids))
  ]);
  return {
    data: regions.map((r) => ({
      ...r,
      countries: countries.filter((c) => c.regionId === r.id).map(({ iso2, name }) => ({ iso2, name })),
      paymentProviders: providers.filter((p) => p.regionId === r.id).map((p) => p.providerId),
      taxRates: rates.filter((x) => x.regionId === r.id && !x.deletedAt)
    }))
  };
});

export { index_get as default };
//# sourceMappingURL=index23.get.mjs.map
