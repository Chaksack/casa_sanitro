import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { d as useTx, b as apiKey, n as notFound, e as badRequest, f as apiKeySalesChannel } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { a as apiKeyUpdateSchema } from '../../../../_/auth2.mjs';
import { i as idParamSchema } from '../../../../_/common.mjs';
import 'zod';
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

const _id__patch = defineValidatedHandler({ params: idParamSchema, body: apiKeyUpdateSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const updated = await useTx(async (tx) => {
    const [row] = await tx.update(apiKey).set({ title: body.title }).where(and(eq(apiKey.id, params.id), isNull(apiKey.deletedAt))).returning({ id: apiKey.id, type: apiKey.type, title: apiKey.title });
    if (!row) throw notFound("API key");
    if (body.salesChannelIds) {
      if (row.type !== "publishable") throw badRequest("Only publishable keys have sales channels");
      await tx.delete(apiKeySalesChannel).where(eq(apiKeySalesChannel.apiKeyId, row.id));
      if (body.salesChannelIds.length) {
        await tx.insert(apiKeySalesChannel).values(body.salesChannelIds.map((salesChannelId) => ({ apiKeyId: row.id, salesChannelId })));
      }
    }
    return row;
  });
  await audit(event, actor, "api_key.updated", "api_key", params.id);
  return { apiKey: updated };
});

export { _id__patch as default };
//# sourceMappingURL=_id_.patch.mjs.map
