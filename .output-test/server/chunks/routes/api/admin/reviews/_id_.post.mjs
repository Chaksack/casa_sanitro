import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb, aQ as productReview, n as notFound } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { i as idParamSchema } from '../../../../_/common.mjs';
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

const _id__post = defineValidatedHandler({ params: idParamSchema, body: z.object({ status: z.enum(["pending", "approved", "rejected"]) }) }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  const [row] = await useDb().update(productReview).set({ status: body.status }).where(eq(productReview.id, params.id)).returning({ id: productReview.id });
  if (!row) throw notFound("Review");
  await audit(event, actor, `review.${body.status}`, "review", params.id);
  return { id: params.id, status: body.status };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
