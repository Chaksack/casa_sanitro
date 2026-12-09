import { d as defineApiHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb, au as stockLocation, as as shippingProfile, R as store, o as regionCountry, av as serviceZone, aw as serviceZoneCountry, a0 as shippingOption, a1 as shippingOptionPrice } from '../../../../nitro/nitro.mjs';
import { isNull, asc, inArray } from 'drizzle-orm';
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

const setup_get = defineApiHandler(async (event) => {
  var _a;
  await requireAdmin(event);
  const db = useDb();
  const [locations, profiles, [storeRow], countries] = await Promise.all([
    db.select().from(stockLocation).where(isNull(stockLocation.deletedAt)).orderBy(asc(stockLocation.createdAt)),
    db.select().from(shippingProfile).where(isNull(shippingProfile.deletedAt)).orderBy(asc(shippingProfile.createdAt)),
    db.select({ defaultLocationId: store.defaultLocationId }).from(store).limit(1),
    db.select({ iso2: regionCountry.iso2, name: regionCountry.name }).from(regionCountry).orderBy(asc(regionCountry.name))
  ]);
  const locIds = locations.map((l) => l.id);
  const zones = locIds.length ? await db.select().from(serviceZone).where(inArray(serviceZone.locationId, locIds)).orderBy(asc(serviceZone.createdAt)) : [];
  const zoneIds = zones.map((z) => z.id);
  const [zoneCountries, options] = await Promise.all([
    zoneIds.length ? db.select().from(serviceZoneCountry).where(inArray(serviceZoneCountry.serviceZoneId, zoneIds)) : Promise.resolve([]),
    zoneIds.length ? db.select().from(shippingOption).where(inArray(shippingOption.serviceZoneId, zoneIds)).orderBy(asc(shippingOption.createdAt)) : Promise.resolve([])
  ]);
  const liveOptions = options.filter((o) => !o.deletedAt);
  const prices = liveOptions.length ? await db.select().from(shippingOptionPrice).where(inArray(shippingOptionPrice.shippingOptionId, liveOptions.map((o) => o.id))) : [];
  return {
    defaultLocationId: (_a = storeRow == null ? void 0 : storeRow.defaultLocationId) != null ? _a : null,
    countries,
    profiles,
    locations: locations.map((l) => ({
      ...l,
      serviceZones: zones.filter((z) => z.locationId === l.id).map((z) => ({
        ...z,
        countries: zoneCountries.filter((c) => c.serviceZoneId === z.id).map((c) => c.countryCode),
        shippingOptions: liveOptions.filter((o) => o.serviceZoneId === z.id).map((o) => ({ ...o, prices: prices.filter((p) => p.shippingOptionId === o.id).map(({ currencyCode, regionId, amount }) => ({ currencyCode, regionId, amount })) }))
      }))
    }))
  };
});

export { setup_get as default };
//# sourceMappingURL=setup.get.mjs.map
