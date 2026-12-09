import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { r as randomToken, a as redact, s as sha256 } from '../../../_/crypto.mjs';
import { a as apiError, d as useTx, b as apiKey, f as apiKeySalesChannel } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { b as apiKeyCreateSchema } from '../../../_/auth2.mjs';
import 'zod';
import 'drizzle-orm';
import '../../../_/roles.mjs';
import 'node:crypto';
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

const index_post = defineValidatedHandler({ body: apiKeyCreateSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  if (body.type === "secret" && actor.type !== "user") throw apiError(403, "forbidden", "Secret keys can only be created by a signed-in user");
  const token = randomToken(body.type === "secret" ? "sk_" : "pk_", 32);
  const created = await useTx(async (tx) => {
    var _a;
    const [row] = await tx.insert(apiKey).values({
      title: body.title,
      type: body.type,
      token: body.type === "secret" ? sha256(token) : token,
      redacted: redact(token),
      createdBy: actor.id
    }).returning({ id: apiKey.id, title: apiKey.title, type: apiKey.type, redacted: apiKey.redacted, createdAt: apiKey.createdAt });
    if (body.type === "publishable" && ((_a = body.salesChannelIds) == null ? void 0 : _a.length)) {
      await tx.insert(apiKeySalesChannel).values(body.salesChannelIds.map((salesChannelId) => ({ apiKeyId: row.id, salesChannelId })));
    }
    return row;
  });
  await audit(event, actor, "api_key.created", "api_key", created.id, { type: body.type, title: body.title });
  return { apiKey: created, token };
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map
