import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { d as useTx, R as store, c as conflict, r as region, n as notFound, o as regionCountry } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { eq, and, isNull } from 'drizzle-orm';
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

const _id__delete = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  const actor = await requireAdmin(event, "admin");
  await useTx(async (tx) => {
    const [isDefault] = await tx.select({ id: store.id }).from(store).where(eq(store.defaultRegionId, params.id));
    if (isDefault) throw conflict("This is the default region. Pick another default in Store settings first.");
    const [row] = await tx.update(region).set({ deletedAt: /* @__PURE__ */ new Date() }).where(and(eq(region.id, params.id), isNull(region.deletedAt))).returning({ id: region.id });
    if (!row) throw notFound("Region");
    await tx.update(regionCountry).set({ regionId: null }).where(eq(regionCountry.regionId, params.id));
  });
  await audit(event, actor, "region.deleted", "region", params.id);
  return { id: params.id, deleted: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
