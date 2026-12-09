import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { d as useTx, u as useDb, ab as inventoryLevel, V as inventoryItem, n as notFound } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { eq } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { i as inventoryItemUpdateSchema } from '../../../../_/fulfillment.mjs';
import { u as updateLevel } from '../../../../_/inventory.mjs';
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

const _id__post = defineValidatedHandler({ params: idParamSchema, body: inventoryItemUpdateSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  await useTx(async (tx) => {
    var _a;
    if (body.lowStockThreshold !== void 0) {
      const [row] = await tx.update(inventoryItem).set({ lowStockThreshold: body.lowStockThreshold }).where(eq(inventoryItem.id, params.id)).returning({ id: inventoryItem.id });
      if (!row) throw notFound("Inventory item");
    }
    for (const level of (_a = body.levels) != null ? _a : []) await updateLevel(tx, params.id, level);
  });
  await audit(event, actor, "inventory.adjusted", "inventory_item", params.id, { levels: body.levels, lowStockThreshold: body.lowStockThreshold });
  const levels = await useDb().select().from(inventoryLevel).where(eq(inventoryLevel.inventoryItemId, params.id));
  return { id: params.id, levels: levels.map((l) => ({ locationId: l.locationId, stocked: l.stocked, reserved: l.reserved, incoming: l.incoming, available: l.stocked - l.reserved })) };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
