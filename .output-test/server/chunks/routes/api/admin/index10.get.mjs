import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb } from '../../../nitro/nitro.mjs';
import { l as listDraftOrders } from '../../../_/draft-order.mjs';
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
import '../../../_/cart.mjs';
import '../../../_/totals.mjs';
import '../../../_/inventory.mjs';

const index_get = defineApiHandler(async (event) => {
  await requireAdmin(event);
  return { data: await listDraftOrders(useDb()) };
});

export { index_get as default };
//# sourceMappingURL=index10.get.mjs.map
