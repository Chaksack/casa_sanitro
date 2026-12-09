import { a as defineValidatedHandler, l as listResponse } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { ax as giftCard, u as useDb } from '../../../nitro/nitro.mjs';
import { and, isNull, ilike, desc, count } from 'drizzle-orm';
import { z } from 'zod';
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

const index_get = defineValidatedHandler({ query: z.object({ limit: z.coerce.number().int().min(1).max(200).default(20), offset: z.coerce.number().int().min(0).default(0), q: z.string().max(60).optional() }) }, async (event, { query }) => {
  var _a;
  await requireAdmin(event);
  const where = and(isNull(giftCard.deletedAt), query.q ? ilike(giftCard.code, `%${query.q}%`) : void 0);
  const [rows, [total]] = await Promise.all([useDb().select().from(giftCard).where(where).orderBy(desc(giftCard.createdAt)).limit(query.limit).offset(query.offset), useDb().select({ value: count() }).from(giftCard).where(where)]);
  return listResponse(rows.map((g) => ({ ...g, code: void 0, codeLast4: g.code.slice(-4) })), (_a = total == null ? void 0 : total.value) != null ? _a : 0, query.limit, query.offset);
});

export { index_get as default };
//# sourceMappingURL=index12.get.mjs.map
