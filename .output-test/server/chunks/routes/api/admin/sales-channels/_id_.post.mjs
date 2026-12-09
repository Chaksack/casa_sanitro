import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb, R as store, c as conflict, s as salesChannel, n as notFound } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { eq, and, isNull } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { s as salesChannelInputSchema } from '../../../../_/region.mjs';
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
import '../../../../_/countries.mjs';

const _id__post = defineValidatedHandler({ params: idParamSchema, body: salesChannelInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const db = useDb();
  if (body.isDisabled) {
    const [isDefault] = await db.select({ id: store.id }).from(store).where(eq(store.defaultSalesChannelId, params.id));
    if (isDefault) throw conflict("The default sales channel can't be disabled");
  }
  const [row] = await db.update(salesChannel).set(body).where(and(eq(salesChannel.id, params.id), isNull(salesChannel.deletedAt))).returning();
  if (!row) throw notFound("Sales channel");
  await audit(event, actor, "sales_channel.updated", "sales_channel", params.id, { isDisabled: body.isDisabled });
  return { salesChannel: row };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
