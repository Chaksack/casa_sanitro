import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../../_/auth.mjs';
import { u as useDb, aV as newId, aU as webhookDelivery, aW as attemptDelivery } from '../../../../../nitro/nitro.mjs';
import { w as webhookKey } from '../../../../../_/webhooks.mjs';
import { and, eq } from 'drizzle-orm';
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

const test_post = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requireAdmin(event, "admin");
  const db = useDb();
  const id = newId("evt");
  const [d] = await db.insert(webhookDelivery).values({ endpointId: params.id, eventId: id, eventName: "ping", payload: { id, type: "ping", created_at: (/* @__PURE__ */ new Date()).toISOString(), data: {} }, nextAttemptAt: /* @__PURE__ */ new Date() }).returning();
  const outcome = await attemptDelivery(db, d, { serverKey: webhookKey() });
  const [row] = await db.select().from(webhookDelivery).where(and(eq(webhookDelivery.id, d.id)));
  return { outcome, delivery: row };
});

export { test_post as default };
//# sourceMappingURL=test.post.mjs.map
