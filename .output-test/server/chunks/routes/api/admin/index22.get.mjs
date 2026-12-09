import { a as defineValidatedHandler, l as listResponse } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb } from '../../../nitro/nitro.mjs';
import { z } from 'zod';
import { c as listPromotions } from '../../../_/promotion-admin.mjs';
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

const index_get = defineValidatedHandler({ query: z.object({ limit: z.coerce.number().int().min(1).max(200).default(20), offset: z.coerce.number().int().min(0).default(0), q: z.string().max(60).optional(), status: z.enum(["draft", "active", "inactive"]).optional() }) }, async (event, { query }) => {
  await requireAdmin(event);
  const { data, count } = await listPromotions(useDb(), query);
  return listResponse(data, count, query.limit, query.offset);
});

export { index_get as default };
//# sourceMappingURL=index22.get.mjs.map
