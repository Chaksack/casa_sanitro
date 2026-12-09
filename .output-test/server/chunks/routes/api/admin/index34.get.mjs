import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, aS as webhookEndpoint, aU as webhookDelivery } from '../../../nitro/nitro.mjs';
import { isNull, desc, sql, and, inArray } from 'drizzle-orm';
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
  await requireAdmin(event, "admin");
  const db = useDb();
  const rows = await db.select().from(webhookEndpoint).where(isNull(webhookEndpoint.deletedAt)).orderBy(desc(webhookEndpoint.createdAt));
  const ids = rows.map((r) => r.id);
  const stats = ids.length ? await db.select({ endpointId: webhookDelivery.endpointId, status: webhookDelivery.status, n: sql`count(*)::int` }).from(webhookDelivery).where(and(inArray(webhookDelivery.endpointId, ids), sql`${webhookDelivery.createdAt} > now() - interval '7 days'`)).groupBy(webhookDelivery.endpointId, webhookDelivery.status) : [];
  return {
    data: rows.map(({ secretSalt: _s, secretHash: _h, ...r }) => ({
      ...r,
      last7Days: Object.fromEntries(stats.filter((s) => s.endpointId === r.id).map((s) => [s.status, s.n]))
    }))
  };
});

export { index_get as default };
//# sourceMappingURL=index34.get.mjs.map
