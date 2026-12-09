import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as runCronJob } from '../../../_/cron.mjs';
import { d as deliverDueWebhooks } from '../../../_/webhooks.mjs';
import '../../../nitro/nitro.mjs';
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
import 'node:crypto';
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
import 'drizzle-orm';
import 'resend';
import 'node:url';
import 'ipx';
import 'zod';
import '../../../_/crypto.mjs';
import '../../../_/audit.mjs';

const webhookRetry_get = defineApiHandler((event) => runCronJob(event, "webhook-retry", () => deliverDueWebhooks(100)));

export { webhookRetry_get as default };
//# sourceMappingURL=webhook-retry.get.mjs.map
