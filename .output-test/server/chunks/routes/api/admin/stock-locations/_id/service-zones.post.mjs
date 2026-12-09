import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../../_/auth.mjs';
import { d as useTx, au as stockLocation, n as notFound, av as serviceZone, aw as serviceZoneCountry } from '../../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../../_/audit.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../../_/common.mjs';
import { s as serviceZoneInputSchema } from '../../../../../_/fulfillment.mjs';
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

const serviceZones_post = defineValidatedHandler({ params: idParamSchema, body: serviceZoneInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const zone = await useTx(async (tx) => {
    const [loc] = await tx.select({ id: stockLocation.id }).from(stockLocation).where(and(eq(stockLocation.id, params.id), isNull(stockLocation.deletedAt)));
    if (!loc) throw notFound("Location");
    const [row] = await tx.insert(serviceZone).values({ name: body.name, locationId: params.id }).returning();
    await tx.insert(serviceZoneCountry).values([...new Set(body.countries)].map((countryCode) => ({ serviceZoneId: row.id, countryCode })));
    return row;
  });
  await audit(event, actor, "service_zone.created", "service_zone", zone.id);
  return { serviceZone: zone };
});

export { serviceZones_post as default };
//# sourceMappingURL=service-zones.post.mjs.map
