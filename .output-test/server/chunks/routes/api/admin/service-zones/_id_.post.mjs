import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { d as useTx, av as serviceZone, n as notFound, aw as serviceZoneCountry } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { eq } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { s as serviceZoneInputSchema } from '../../../../_/fulfillment.mjs';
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

const _id__post = defineValidatedHandler({ params: idParamSchema, body: serviceZoneInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const zone = await useTx(async (tx) => {
    const [row] = await tx.update(serviceZone).set({ name: body.name }).where(eq(serviceZone.id, params.id)).returning();
    if (!row) throw notFound("Service zone");
    await tx.delete(serviceZoneCountry).where(eq(serviceZoneCountry.serviceZoneId, params.id));
    await tx.insert(serviceZoneCountry).values([...new Set(body.countries)].map((countryCode) => ({ serviceZoneId: params.id, countryCode })));
    return row;
  });
  await audit(event, actor, "service_zone.updated", "service_zone", params.id);
  return { serviceZone: zone };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
