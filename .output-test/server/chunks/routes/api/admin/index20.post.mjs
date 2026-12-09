import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, au as stockLocation } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { l as locationInputSchema } from '../../../_/fulfillment.mjs';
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
import '../../../_/common.mjs';

const index_post = defineValidatedHandler({ body: locationInputSchema }, async (event, { body }) => {
  var _a;
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().insert(stockLocation).values({ name: body.name, address: (_a = body.address) != null ? _a : null }).returning();
  await audit(event, actor, "location.created", "stock_location", row.id);
  return { location: row };
});

export { index_post as default };
//# sourceMappingURL=index20.post.mjs.map
