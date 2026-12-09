import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, s as salesChannel } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { s as salesChannelInputSchema } from '../../../_/region.mjs';
import 'zod';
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
import '../../../_/countries.mjs';

const index_post = defineValidatedHandler({ body: salesChannelInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().insert(salesChannel).values(body).returning();
  await audit(event, actor, "sales_channel.created", "sales_channel", row.id);
  return { salesChannel: row };
});

export { index_post as default };
//# sourceMappingURL=index17.post.mjs.map
