import { d as defineApiHandler } from '../../../_/api.mjs';
import { a as requirePublishableKey } from '../../../_/auth.mjs';
import { u as useDb, r as region, o as regionCountry, aP as regionPaymentProvider } from '../../../nitro/nitro.mjs';
import { a as useConfiguredProviders } from '../../../_/payments.mjs';
import { d as defaultRegionId } from '../../../_/store2.mjs';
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
import 'stripe';
import '../../../_/cart.mjs';
import '../../../_/totals.mjs';

const index_get = defineApiHandler(async (event) => {
  await requirePublishableKey(event);
  const db = useDb();
  const regions = await db.select({ id: region.id, name: region.name, currencyCode: region.currencyCode, taxInclusive: region.taxInclusive }).from(region).where(isNull(region.deletedAt)).orderBy(asc(region.createdAt));
  const ids = regions.map((r) => r.id);
  const [countries, providers] = ids.length ? await Promise.all([db.select().from(regionCountry).where(inArray(regionCountry.regionId, ids)).orderBy(asc(regionCountry.name)), db.select().from(regionPaymentProvider).where(inArray(regionPaymentProvider.regionId, ids))]) : [[], []];
  const configured = await useConfiguredProviders();
  return {
    defaultRegionId: await defaultRegionId(),
    data: regions.map((r) => ({
      ...r,
      countries: countries.filter((c) => c.regionId === r.id).map(({ iso2, name }) => ({ iso2, name })),
      paymentProviders: providers.filter((p) => p.regionId === r.id && configured(p.providerId)).map((p) => p.providerId)
    }))
  };
});

export { index_get as default };
//# sourceMappingURL=index4.get.mjs.map
