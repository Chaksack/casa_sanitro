import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, p as promotion, i as campaign } from '../../../nitro/nitro.mjs';
import { count, eq, isNull, desc } from 'drizzle-orm';
import 'zod';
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

const index_get = defineApiHandler(async (event) => {
  await requireAdmin(event);
  const rows = await useDb().select({ c: campaign, promotionCount: count(promotion.id) }).from(campaign).leftJoin(promotion, eq(promotion.campaignId, campaign.id)).where(isNull(campaign.deletedAt)).groupBy(campaign.id).orderBy(desc(campaign.createdAt));
  return { data: rows.map(({ c, promotionCount }) => ({ ...c, promotionCount })) };
});

export { index_get as default };
//# sourceMappingURL=index3.get.mjs.map
