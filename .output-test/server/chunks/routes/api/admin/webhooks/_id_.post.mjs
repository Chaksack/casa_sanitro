import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { aT as assertSafeWebhookUrl, ay as useServerConfig, u as useDb, aS as webhookEndpoint, n as notFound } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { z } from 'zod';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { W as WEBHOOK_EVENTS } from '../../../../_/webhook-events.mjs';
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

const schema = z.object({
  url: z.string().trim().max(2e3).optional(),
  description: z.string().trim().max(200).nullish(),
  events: z.array(z.enum(["*", ...WEBHOOK_EVENTS])).min(1).max(50).optional(),
  status: z.enum(["enabled", "disabled"]).optional()
});
const _id__post = defineValidatedHandler({ params: idParamSchema, body: schema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  if (body.url) assertSafeWebhookUrl(body.url, useServerConfig().allowInsecureWebhooks);
  const [row] = await useDb().update(webhookEndpoint).set(body).where(and(eq(webhookEndpoint.id, params.id), isNull(webhookEndpoint.deletedAt))).returning();
  if (!row) throw notFound("Webhook");
  await audit(event, actor, "webhook.updated", "webhook", params.id, { status: body.status });
  const { secretSalt: _s, secretHash: _h, ...safe } = row;
  return { endpoint: safe };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
