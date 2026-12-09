import { a as defineValidatedHandler } from '../../../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../../../_/auth.mjs';
import { u as useDb, ad as price, n as notFound } from '../../../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../../../_/audit.mjs';
import { and, eq } from 'drizzle-orm';
import { z } from 'zod';
import '../../../../../../_/crypto.mjs';
import 'node:crypto';
import '../../../../../../_/roles.mjs';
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

const _priceId__delete = defineValidatedHandler({ params: z.object({ id: z.string(), priceId: z.string() }) }, async (event, { params }) => {
  const actor = await requireAdmin(event);
  const [row] = await useDb().delete(price).where(and(eq(price.id, params.priceId), eq(price.priceListId, params.id))).returning({ id: price.id });
  if (!row) throw notFound("Price");
  await audit(event, actor, "price_list.price_removed", "price_list", params.id);
  return { id: params.priceId, deleted: true };
});

export { _priceId__delete as default };
//# sourceMappingURL=_priceId_.delete.mjs.map
