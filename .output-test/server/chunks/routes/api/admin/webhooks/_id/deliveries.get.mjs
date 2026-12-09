import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../../_/auth.mjs';
import { u as useDb, aU as webhookDelivery } from '../../../../../nitro/nitro.mjs';
import { eq, desc } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../../_/common.mjs';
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

const deliveries_get = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requireAdmin(event, "admin");
  const rows = await useDb().select().from(webhookDelivery).where(eq(webhookDelivery.endpointId, params.id)).orderBy(desc(webhookDelivery.createdAt)).limit(50);
  return { data: rows };
});

export { deliveries_get as default };
//# sourceMappingURL=deliveries.get.mjs.map
