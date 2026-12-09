import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb, R as store, c as conflict, ab as inventoryLevel, au as stockLocation, n as notFound } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { eq, and, or, gt, isNull } from 'drizzle-orm';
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
  const db = useDb();
  const [isDefault] = await db.select({ id: store.id }).from(store).where(eq(store.defaultLocationId, params.id));
  if (isDefault) throw conflict("This is the default location. Pick another default in Store settings first.");
  const [held] = await db.select({ id: inventoryLevel.id }).from(inventoryLevel).where(and(eq(inventoryLevel.locationId, params.id), or(gt(inventoryLevel.stocked, 0), gt(inventoryLevel.reserved, 0)))).limit(1);
  if (held) throw conflict("This location still holds or reserves stock. Move or zero it first.");
  const [row] = await db.update(stockLocation).set({ deletedAt: /* @__PURE__ */ new Date() }).where(and(eq(stockLocation.id, params.id), isNull(stockLocation.deletedAt))).returning({ id: stockLocation.id });
  if (!row) throw notFound("Location");
  await audit(event, actor, "location.deleted", "stock_location", params.id);
  return { id: params.id, deleted: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
