import { sql, eq, isNull, or, ilike, and, asc, count, inArray } from 'drizzle-orm';
import { ab as inventoryLevel, U as productVariant, m as product, V as inventoryItem, n as notFound, a as apiError } from '../nitro/nitro.mjs';

async function listInventory(db, query) {
  var _a;
  const v = productVariant;
  const levelAgg = db.select({
    itemId: inventoryLevel.inventoryItemId,
    stocked: sql`sum(${inventoryLevel.stocked})::int`.as("stocked"),
    reserved: sql`sum(${inventoryLevel.reserved})::int`.as("reserved"),
    incoming: sql`sum(${inventoryLevel.incoming})::int`.as("incoming")
  }).from(inventoryLevel).where(query.locationId ? eq(inventoryLevel.locationId, query.locationId) : void 0).groupBy(inventoryLevel.inventoryItemId).as("lv");
  const available = sql`(coalesce(${levelAgg.stocked}, 0) - coalesce(${levelAgg.reserved}, 0))`;
  const filters = [isNull(v.deletedAt), isNull(product.deletedAt), eq(v.manageInventory, true)];
  if (query.q) {
    const like = `%${query.q}%`;
    filters.push(or(ilike(product.title, like), ilike(v.sku, like), ilike(v.title, like)));
  }
  if (query.status === "out_of_stock") filters.push(sql`${available} <= 0`);
  if (query.status === "low_stock") filters.push(sql`${available} > 0 and ${available} <= ${inventoryItem.lowStockThreshold}`);
  if (query.status === "in_stock") filters.push(sql`${available} > ${inventoryItem.lowStockThreshold}`);
  const where = and(...filters);
  const base = () => db.select({
    id: inventoryItem.id,
    sku: inventoryItem.sku,
    lowStockThreshold: inventoryItem.lowStockThreshold,
    variantId: v.id,
    variantTitle: v.title,
    productId: product.id,
    productTitle: product.title,
    productHandle: product.handle,
    thumbnail: product.thumbnail,
    stocked: sql`coalesce(${levelAgg.stocked}, 0)::int`,
    reserved: sql`coalesce(${levelAgg.reserved}, 0)::int`,
    incoming: sql`coalesce(${levelAgg.incoming}, 0)::int`,
    available: sql`${available}::int`
  }).from(inventoryItem).innerJoin(v, eq(v.id, inventoryItem.variantId)).innerJoin(product, eq(product.id, v.productId)).leftJoin(levelAgg, eq(levelAgg.itemId, inventoryItem.id)).where(where);
  const [rows, [total]] = await Promise.all([
    base().orderBy(asc(product.title), asc(v.rank)).limit(query.limit).offset(query.offset),
    db.select({ value: count() }).from(inventoryItem).innerJoin(v, eq(v.id, inventoryItem.variantId)).innerJoin(product, eq(product.id, v.productId)).leftJoin(levelAgg, eq(levelAgg.itemId, inventoryItem.id)).where(where)
  ]);
  const ids = rows.map((r) => r.id);
  const levels = ids.length ? await db.select({ itemId: inventoryLevel.inventoryItemId, locationId: inventoryLevel.locationId, stocked: inventoryLevel.stocked, reserved: inventoryLevel.reserved, incoming: inventoryLevel.incoming }).from(inventoryLevel).where(inArray(inventoryLevel.inventoryItemId, ids)) : [];
  return {
    data: rows.map((r) => ({
      ...r,
      status: r.available <= 0 ? "out_of_stock" : r.available <= r.lowStockThreshold ? "low_stock" : "in_stock",
      levels: levels.filter((l) => l.itemId === r.id).map(({ itemId: _i, ...l }) => ({ ...l, available: l.stocked - l.reserved }))
    })),
    count: (_a = total == null ? void 0 : total.value) != null ? _a : 0
  };
}
async function updateLevel(db, inventoryItemId, u) {
  const [item] = await db.select({ id: inventoryItem.id }).from(inventoryItem).where(eq(inventoryItem.id, inventoryItemId));
  if (!item) throw notFound("Inventory item");
  await db.insert(inventoryLevel).values({ inventoryItemId, locationId: u.locationId }).onConflictDoNothing();
  const stocked = u.stocked !== void 0 ? sql`${u.stocked}` : u.adjustment !== void 0 ? sql`${inventoryLevel.stocked} + ${u.adjustment}` : sql`${inventoryLevel.stocked}`;
  const [row] = await db.update(inventoryLevel).set({ stocked, ...u.incoming !== void 0 ? { incoming: u.incoming } : {} }).where(and(eq(inventoryLevel.inventoryItemId, inventoryItemId), eq(inventoryLevel.locationId, u.locationId), sql`${stocked} >= ${inventoryLevel.reserved}`)).returning();
  if (!row) throw apiError(409, "insufficient_stock", "Stocked quantity cannot be lower than the quantity already reserved for orders");
  return row;
}
async function tryReserveAt(db, inventoryItemId, locationId, quantity, allowBackorder = false) {
  const rows = await db.update(inventoryLevel).set({ reserved: sql`${inventoryLevel.reserved} + ${quantity}` }).where(
    and(
      eq(inventoryLevel.inventoryItemId, inventoryItemId),
      eq(inventoryLevel.locationId, locationId),
      allowBackorder ? void 0 : sql`${inventoryLevel.stocked} - ${inventoryLevel.reserved} >= ${quantity}`
    )
  ).returning({ id: inventoryLevel.id });
  return rows.length > 0;
}
async function reserveAnywhere(db, inventoryItemId, quantity, preferredLocationId, allowBackorder = false) {
  const levels = await db.select({ locationId: inventoryLevel.locationId, available: sql`${inventoryLevel.stocked} - ${inventoryLevel.reserved}` }).from(inventoryLevel).where(eq(inventoryLevel.inventoryItemId, inventoryItemId));
  const ordered = [...levels].sort((a, b) => a.locationId === preferredLocationId ? -1 : b.locationId === preferredLocationId ? 1 : b.available - a.available);
  for (const l of ordered) {
    if (await tryReserveAt(db, inventoryItemId, l.locationId, quantity)) return l.locationId;
  }
  if (allowBackorder && ordered[0] && await tryReserveAt(db, inventoryItemId, ordered[0].locationId, quantity, true)) return ordered[0].locationId;
  return null;
}
async function releaseAt(db, inventoryItemId, locationId, quantity) {
  await db.update(inventoryLevel).set({ reserved: sql`greatest(${inventoryLevel.reserved} - ${quantity}, 0)` }).where(and(eq(inventoryLevel.inventoryItemId, inventoryItemId), eq(inventoryLevel.locationId, locationId)));
}
async function consumeReservedAt(db, inventoryItemId, locationId, quantity) {
  await db.update(inventoryLevel).set({
    reserved: sql`greatest(${inventoryLevel.reserved} - ${quantity}, 0)`,
    stocked: sql`greatest(${inventoryLevel.stocked} - ${quantity}, 0)`
  }).where(and(eq(inventoryLevel.inventoryItemId, inventoryItemId), eq(inventoryLevel.locationId, locationId)));
}
async function restockAt(db, inventoryItemId, locationId, quantity) {
  await db.insert(inventoryLevel).values({ inventoryItemId, locationId }).onConflictDoNothing();
  await db.update(inventoryLevel).set({ stocked: sql`${inventoryLevel.stocked} + ${quantity}` }).where(and(eq(inventoryLevel.inventoryItemId, inventoryItemId), eq(inventoryLevel.locationId, locationId)));
}

export { releaseAt as a, restockAt as b, consumeReservedAt as c, listInventory as l, reserveAnywhere as r, tryReserveAt as t, updateLevel as u };
//# sourceMappingURL=inventory.mjs.map
