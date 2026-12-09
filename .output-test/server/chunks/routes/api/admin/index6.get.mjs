import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, r as region, o as regionCountry } from '../../../nitro/nitro.mjs';
import { eq, isNull } from 'drizzle-orm';
import { a as allCountries } from '../../../_/countries.mjs';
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
  const assigned = await useDb().select({ iso2: regionCountry.iso2, regionId: regionCountry.regionId, regionName: region.name }).from(regionCountry).innerJoin(region, eq(region.id, regionCountry.regionId)).where(isNull(region.deletedAt));
  const byIso = new Map(assigned.map((a) => [a.iso2, a]));
  return { data: allCountries().map((c) => {
    var _a, _b, _c, _d;
    return { ...c, regionId: (_b = (_a = byIso.get(c.iso2)) == null ? void 0 : _a.regionId) != null ? _b : null, regionName: (_d = (_c = byIso.get(c.iso2)) == null ? void 0 : _c.regionName) != null ? _d : null };
  }) };
});

export { index_get as default };
//# sourceMappingURL=index6.get.mjs.map
