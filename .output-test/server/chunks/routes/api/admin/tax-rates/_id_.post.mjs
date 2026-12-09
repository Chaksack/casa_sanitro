import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { d as useTx, $ as taxRate, n as notFound } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { and, eq, isNull, ne } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { t as taxRateInputSchema } from '../../../../_/region.mjs';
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

const _id__post = defineValidatedHandler({ params: idParamSchema, body: taxRateInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const rate = await useTx(async (tx) => {
    const isDefault = body.isDefault && !body.productTypeId;
    const [row] = await tx.update(taxRate).set({ ...body, isDefault, productTypeId: body.productTypeId || null }).where(and(eq(taxRate.id, params.id), isNull(taxRate.deletedAt))).returning();
    if (!row) throw notFound("Tax rate");
    if (isDefault) await tx.update(taxRate).set({ isDefault: false }).where(and(eq(taxRate.regionId, row.regionId), ne(taxRate.id, row.id)));
    return row;
  });
  await audit(event, actor, "tax_rate.updated", "tax_rate", params.id, { rateBps: body.rateBps });
  return { taxRate: rate };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
