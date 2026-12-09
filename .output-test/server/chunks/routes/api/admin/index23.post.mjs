import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { aT as assertSafeWebhookUrl, ay as useServerConfig, aY as createEndpoint, u as useDb } from '../../../nitro/nitro.mjs';
import { w as webhookKey } from '../../../_/webhooks.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { z } from 'zod';
import { W as WEBHOOK_EVENTS } from '../../../_/webhook-events.mjs';
import '../../../_/crypto.mjs';
import 'node:crypto';
import 'drizzle-orm';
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

const schema = z.object({
  url: z.string().trim().max(2e3),
  description: z.string().trim().max(200).nullish(),
  events: z.array(z.enum(["*", ...WEBHOOK_EVENTS])).min(1).max(50)
});
const index_post = defineValidatedHandler({ body: schema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  assertSafeWebhookUrl(body.url, useServerConfig().allowInsecureWebhooks);
  const { endpoint, secret } = await createEndpoint(useDb(), webhookKey(), body);
  await audit(event, actor, "webhook.created", "webhook", endpoint.id, { url: body.url, events: body.events });
  const { secretSalt: _s, secretHash: _h, ...safe } = endpoint;
  return { endpoint: safe, secret };
});

export { index_post as default };
//# sourceMappingURL=index23.post.mjs.map
