import { eq, and, isNull, desc, inArray } from 'drizzle-orm';
import { t as taxRateFor } from './cart.mjs';
import { x as customer, Q as order, T as orderItem, n as notFound, c as conflict, R as store, U as productVariant, V as inventoryItem, a as apiError, W as reservation, X as paymentCollection, Y as payment, Z as orderTransaction, _ as orderEvent, r as region, e as badRequest, m as product, $ as taxRate, a0 as shippingOption, a1 as shippingOptionPrice, a2 as orderShippingMethod } from '../nitro/nitro.mjs';
import { r as reserveAnywhere } from './inventory.mjs';
import { c as calculatePrices, a as computeTotals } from './totals.mjs';

async function createDraftOrder(tx, input, actor) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
  const [region$1] = await tx.select().from(region).where(and(eq(region.id, input.regionId), isNull(region.deletedAt)));
  if (!region$1) throw badRequest("Unknown region");
  const [store$1] = await tx.select().from(store).limit(1);
  const salesChannelId = input.salesChannelId || (store$1 == null ? void 0 : store$1.defaultSalesChannelId);
  if (!salesChannelId) throw badRequest("Choose a sales channel");
  const variantIds = input.items.map((i) => i.variantId);
  const variants = await tx.select({ id: productVariant.id, title: productVariant.title, sku: productVariant.sku, productId: product.id, productTitle: product.title, thumbnail: product.thumbnail, typeId: product.typeId, isGiftcard: product.isGiftcard }).from(productVariant).innerJoin(product, eq(product.id, productVariant.productId)).where(and(inArray(productVariant.id, variantIds), isNull(productVariant.deletedAt)));
  const prices = await calculatePrices(tx, variantIds, { regionId: region$1.id, currencyCode: region$1.currencyCode });
  const rates = region$1.automaticTaxes ? await tx.select().from(taxRate).where(and(eq(taxRate.regionId, region$1.id), isNull(taxRate.deletedAt))) : [];
  const lines = input.items.map((i, idx) => {
    var _a2, _b2;
    const v = variants.find((x) => x.id === i.variantId);
    if (!v) throw badRequest("Unknown variant");
    const unitPrice = (_b2 = i.unitPrice) != null ? _b2 : (_a2 = prices.get(i.variantId)) == null ? void 0 : _a2.amount;
    if (unitPrice == null) throw apiError(422, "variant_not_priced", `${v.productTitle} has no ${region$1.currencyCode} price; enter one`);
    return { key: String(idx), v, quantity: i.quantity, unitPrice, taxRateBps: taxRateFor(rates, v.typeId) };
  });
  let shipping = null;
  if (input.shippingOptionId) {
    const [opt] = await tx.select().from(shippingOption).where(eq(shippingOption.id, input.shippingOptionId));
    if (!opt) throw badRequest("Unknown shipping option");
    const optPrices = await tx.select().from(shippingOptionPrice).where(and(eq(shippingOptionPrice.shippingOptionId, opt.id), eq(shippingOptionPrice.currencyCode, region$1.currencyCode)));
    const price = (_d = (_b = input.shippingAmount) != null ? _b : (_a = optPrices.find((p) => p.regionId === region$1.id)) == null ? void 0 : _a.amount) != null ? _d : (_c = optPrices.find((p) => !p.regionId)) == null ? void 0 : _c.amount;
    if (price == null) throw badRequest(`This shipping option has no ${region$1.currencyCode} price`);
    shipping = { name: opt.name, amount: price, optionId: opt.id };
  }
  const shippingRate = taxRateFor(rates, null);
  const totals = computeTotals({
    items: lines.map((l) => ({ id: l.key, unitPrice: l.unitPrice, quantity: l.quantity, taxRateBps: l.taxRateBps, isTaxInclusive: region$1.taxInclusive })),
    shippingMethods: shipping ? [{ id: "ship", amount: shipping.amount, taxRateBps: shippingRate, isTaxInclusive: region$1.taxInclusive }] : []
  });
  const email = input.email.toLowerCase();
  const [existing] = await tx.select({ id: customer.id }).from(customer).where(and(eq(customer.email, email), isNull(customer.deletedAt))).orderBy(desc(customer.hasAccount)).limit(1);
  const customerId = (_i = existing == null ? void 0 : existing.id) != null ? _i : (await tx.insert(customer).values({ email, firstName: (_f = (_e = input.shippingAddress) == null ? void 0 : _e.firstName) != null ? _f : null, lastName: (_h = (_g = input.shippingAddress) == null ? void 0 : _g.lastName) != null ? _h : null }).returning({ id: customer.id }))[0].id;
  const [order$1] = await tx.insert(order).values({
    isDraft: true,
    regionId: region$1.id,
    salesChannelId,
    customerId,
    email,
    currencyCode: region$1.currencyCode,
    shippingAddress: (_j = input.shippingAddress) != null ? _j : null,
    billingAddress: (_k = input.shippingAddress) != null ? _k : null,
    isTaxInclusive: region$1.taxInclusive,
    itemSubtotal: totals.itemSubtotal,
    subtotal: totals.subtotal,
    shippingTotal: totals.shippingTotal,
    taxTotal: totals.taxTotal,
    total: totals.total
  }).returning({ id: order.id, displayId: order.displayId });
  await tx.insert(orderItem).values(
    lines.map((l, idx) => {
      const lt = totals.items[idx];
      return { orderId: order$1.id, variantId: l.v.id, productId: l.v.productId, title: l.v.productTitle, variantTitle: l.v.title, sku: l.v.sku, thumbnail: l.v.thumbnail, quantity: l.quantity, unitPrice: l.unitPrice, subtotal: lt.subtotal, taxTotal: lt.taxTotal, total: lt.total, taxRateBps: l.taxRateBps, isTaxInclusive: region$1.taxInclusive, isGiftcard: l.v.isGiftcard, requiresShipping: !l.v.isGiftcard };
    })
  );
  if (shipping) await tx.insert(orderShippingMethod).values({ orderId: order$1.id, shippingOptionId: shipping.optionId, name: shipping.name, amount: shipping.amount, taxTotal: totals.shippingTaxTotal });
  await tx.insert(orderEvent).values({ orderId: order$1.id, type: "draft.created", message: input.note ? `Draft created: ${input.note}` : "Draft order created", actorType: "user", actorId: actor.id, actorName: actor.name });
  return order$1;
}
async function convertDraftOrder(tx, orderId, paid, actor) {
  var _a;
  const [order$1] = await tx.select().from(order).where(and(eq(order.id, orderId), isNull(order.deletedAt)));
  if (!order$1) throw notFound("Draft order");
  if (!order$1.isDraft) throw conflict("This order has already been placed");
  const items = await tx.select().from(orderItem).where(eq(orderItem.orderId, orderId));
  const [store$1] = await tx.select({ locationId: store.defaultLocationId }).from(store).limit(1);
  for (const item of items) {
    if (!item.variantId) continue;
    const [inv] = await tx.select({ id: inventoryItem.id, manage: productVariant.manageInventory, backorder: productVariant.allowBackorder }).from(inventoryItem).innerJoin(productVariant, eq(productVariant.id, inventoryItem.variantId)).where(eq(inventoryItem.variantId, item.variantId));
    if (!(inv == null ? void 0 : inv.manage)) continue;
    const locationId = await reserveAnywhere(tx, inv.id, item.quantity, store$1 == null ? void 0 : store$1.locationId, inv.backorder);
    if (!locationId) throw apiError(409, "insufficient_inventory", `${item.title} (${(_a = item.variantTitle) != null ? _a : ""}) is out of stock`);
    await tx.insert(reservation).values({ inventoryItemId: inv.id, locationId, quantity: item.quantity, orderId, orderItemId: item.id, description: `Order #${order$1.displayId}` });
  }
  const [col] = await tx.insert(paymentCollection).values({ orderId, currencyCode: order$1.currencyCode, amount: order$1.total, capturedAmount: paid ? order$1.total : 0, status: paid ? "completed" : "awaiting" }).returning();
  const [pay] = await tx.insert(payment).values({ paymentCollectionId: col.id, orderId, providerId: "manual", amount: order$1.total, currencyCode: order$1.currencyCode, capturedAmount: paid ? order$1.total : 0, capturedAt: paid ? /* @__PURE__ */ new Date() : null }).returning({ id: payment.id });
  if (paid) await tx.insert(orderTransaction).values({ orderId, paymentId: pay.id, kind: "capture", amount: order$1.total, currencyCode: order$1.currencyCode, providerId: "manual", note: "Draft marked as paid" });
  await tx.update(order).set({ isDraft: false, paymentStatus: paid ? "captured" : "awaiting", paidTotal: paid ? order$1.total : 0, createdAt: /* @__PURE__ */ new Date() }).where(eq(order.id, orderId));
  await tx.insert(orderEvent).values({ orderId, type: "order.placed", message: paid ? "Draft converted and marked as paid" : "Draft converted \xB7 payment awaiting", tone: paid ? "ok" : "warn", actorType: "user", actorId: actor.id, actorName: actor.name });
  return { id: orderId, displayId: order$1.displayId, email: order$1.email, total: order$1.total, currencyCode: order$1.currencyCode };
}
async function listDraftOrders(db) {
  const rows = await db.select({ id: order.id, displayId: order.displayId, email: order.email, total: order.total, currencyCode: order.currencyCode, createdAt: order.createdAt, firstName: customer.firstName, lastName: customer.lastName }).from(order).leftJoin(customer, eq(customer.id, order.customerId)).where(and(eq(order.isDraft, true), isNull(order.deletedAt))).orderBy(desc(order.createdAt));
  const ids = rows.map((r) => r.id);
  const items = ids.length ? await db.select({ orderId: orderItem.orderId, title: orderItem.title, quantity: orderItem.quantity }).from(orderItem).where(inArray(orderItem.orderId, ids)) : [];
  return rows.map((r) => ({ ...r, items: items.filter((i) => i.orderId === r.id).map(({ title, quantity }) => ({ title, quantity })) }));
}

export { createDraftOrder as a, convertDraftOrder as c, listDraftOrders as l };
//# sourceMappingURL=draft-order.mjs.map
