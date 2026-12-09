import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../../_/auth.mjs';
import { d as useTx, r as region, n as notFound, $ as taxRate } from '../../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../../_/audit.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../../_/common.mjs';
import { t as taxRateInputSchema } from '../../../../../_/region.mjs';
import 'zod';
import '../../../../../_/crypto.mjs';
import 'node:crypto';
import '../../../../../_/roles.mjs';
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
import '../../../../../_/countries.mjs';

const taxRates_post = defineValidatedHandler({ params: idParamSchema, body: taxRateInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const rate = await useTx(async (tx) => {
    const [r] = await tx.select({ id: region.id }).from(region).where(and(eq(region.id, params.id), isNull(region.deletedAt)));
    if (!r) throw notFound("Region");
    const isDefault = body.isDefault && !body.productTypeId;
    if (isDefault) await tx.update(taxRate).set({ isDefault: false }).where(eq(taxRate.regionId, params.id));
    const [row] = await tx.insert(taxRate).values({ ...body, isDefault, productTypeId: body.productTypeId || null, regionId: params.id }).returning();
    return row;
  });
  await audit(event, actor, "tax_rate.created", "tax_rate", rate.id, { rateBps: body.rateBps });
  return { taxRate: rate };
});

export { taxRates_post as default };
//# sourceMappingURL=tax-rates.post.mjs.map
