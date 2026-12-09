import { a as defineValidatedHandler } from '../../../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../../../_/auth.mjs';
import { u as useDb, aU as webhookDelivery, n as notFound, aW as attemptDelivery } from '../../../../../../nitro/nitro.mjs';
import { w as webhookKey } from '../../../../../../_/webhooks.mjs';
import { eq } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../../../_/common.mjs';
import 'zod';
import '../../../../../../_/crypto.mjs';
import 'node:crypto';
import '../../../../../../_/roles.mjs';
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

const retry_post = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requireAdmin(event, "admin");
  const db = useDb();
  const [d] = await db.update(webhookDelivery).set({ status: "pending" }).where(eq(webhookDelivery.id, params.id)).returning();
  if (!d) throw notFound("Delivery");
  return { outcome: await attemptDelivery(db, d, { serverKey: webhookKey() }) };
});

export { retry_post as default };
//# sourceMappingURL=retry.post.mjs.map
