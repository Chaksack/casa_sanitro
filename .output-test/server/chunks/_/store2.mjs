import { u as useDb, n as notFound, a as apiError, r as region, R as store } from '../nitro/nitro.mjs';
import { a as requirePublishableKey, g as getCustomer } from './auth.mjs';
import { and, eq, isNull, asc } from 'drizzle-orm';
import { l as loadCart, c as customerGroupIds } from './cart.mjs';

async function defaultRegionId() {
  var _a;
  const db = useDb();
  const [s] = await db.select({ id: store.defaultRegionId }).from(store).where(isNull(store.deletedAt)).limit(1);
  if (s == null ? void 0 : s.id) return s.id;
  const [first] = await db.select({ id: region.id }).from(region).where(isNull(region.deletedAt)).orderBy(asc(region.createdAt)).limit(1);
  return (_a = first == null ? void 0 : first.id) != null ? _a : null;
}
async function resolveRegion(regionId) {
  const id = regionId || await defaultRegionId();
  if (!id) throw apiError(503, "store_not_configured", "The store has no regions yet");
  const [row] = await useDb().select().from(region).where(and(eq(region.id, id), isNull(region.deletedAt)));
  if (!row) throw apiError(400, "invalid_region", "Unknown region");
  return row;
}
async function storeScope(event, regionId) {
  var _a;
  const { salesChannelIds } = await requirePublishableKey(event);
  const r = await resolveRegion(regionId);
  const customer = await getCustomer(event);
  return { salesChannelIds, regionId: r.id, currencyCode: r.currencyCode, customerGroupIds: await customerGroupIds(useDb(), (_a = customer == null ? void 0 : customer.id) != null ? _a : null) };
}
async function storeCart(event, id) {
  const { salesChannelIds } = await requirePublishableKey(event);
  const cart = await loadCart(useDb(), id);
  if (!salesChannelIds.includes(cart.salesChannelId)) throw notFound("Cart");
  if (cart.customerId) {
    const customer = await getCustomer(event);
    if (customer && customer.id !== cart.customerId) throw notFound("Cart");
  }
  return cart;
}

export { storeScope as a, defaultRegionId as d, resolveRegion as r, storeCart as s };
//# sourceMappingURL=store2.mjs.map
