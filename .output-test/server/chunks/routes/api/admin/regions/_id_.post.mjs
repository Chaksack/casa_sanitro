import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { d as useTx } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { r as regionInputSchema } from '../../../../_/region.mjs';
import { s as saveRegion } from '../../../../_/region2.mjs';
import 'zod';
import '../../../../_/crypto.mjs';
import 'node:crypto';
import 'drizzle-orm';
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

const _id__post = defineValidatedHandler({ params: idParamSchema, body: regionInputSchema.omit({ defaultTaxRate: true }) }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  await useTx((tx) => saveRegion(tx, body, params.id));
  await audit(event, actor, "region.updated", "region", params.id);
  return { region: { id: params.id } };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
