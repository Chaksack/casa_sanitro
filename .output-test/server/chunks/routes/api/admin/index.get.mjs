import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, b as apiKey, s as salesChannel, f as apiKeySalesChannel } from '../../../nitro/nitro.mjs';
import { and, eq, isNull, desc, inArray } from 'drizzle-orm';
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

const index_get = defineValidatedHandler({ query: z.object({ type: z.enum(["publishable", "secret"]) }) }, async (event, { query }) => {
  await requireAdmin(event);
  const db = useDb();
  const keys = await db.select({ id: apiKey.id, title: apiKey.title, type: apiKey.type, token: apiKey.token, redacted: apiKey.redacted, lastUsedAt: apiKey.lastUsedAt, revokedAt: apiKey.revokedAt, createdAt: apiKey.createdAt }).from(apiKey).where(and(eq(apiKey.type, query.type), isNull(apiKey.deletedAt))).orderBy(desc(apiKey.createdAt));
  const links = keys.length ? await db.select({ apiKeyId: apiKeySalesChannel.apiKeyId, id: salesChannel.id, name: salesChannel.name }).from(apiKeySalesChannel).innerJoin(salesChannel, eq(salesChannel.id, apiKeySalesChannel.salesChannelId)).where(inArray(apiKeySalesChannel.apiKeyId, keys.map((k) => k.id))) : [];
  return {
    data: keys.map((k) => ({
      ...k,
      // Publishable tokens are public by design; secret tokens are only ever stored hashed.
      token: k.type === "publishable" ? k.token : void 0,
      salesChannels: links.filter((l) => l.apiKeyId === k.id).map(({ id, name }) => ({ id, name }))
    }))
  };
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
