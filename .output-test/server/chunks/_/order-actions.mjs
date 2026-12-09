import { r as requireAdmin } from './auth.mjs';
import { ay as useServerConfig, u as useDb, a as apiError, S as emitEvent, az as withTx, T as orderItem, W as reservation, Q as order, n as notFound, c as conflict, U as productVariant, V as inventoryItem, R as store, ab as inventoryLevel, _ as orderEvent, aD as fulfillment, Y as payment, aH as fulfillmentItem, e as badRequest, X as paymentCollection, aF as refund, Z as orderTransaction, aG as orderChange, aM as orderVersion, $ as taxRate, m as product, a2 as orderShippingMethod, ai as exchange, aE as orderReturn, aK as exchangeItem, aJ as returnItem, aN as divRound, aI as fulfillmentTracking, au as stockLocation } from '../nitro/nitro.mjs';
import { u as usePaymentProvider, P as PaymentProviderError } from './payments.mjs';
import { a as audit } from './audit.mjs';
import { g as getAdminOrder } from './order-admin.mjs';
import { eq, and, isNull, inArray, sql, asc } from 'drizzle-orm';
import { t as tryReserveAt, a as releaseAt, b as restockAt, c as consumeReservedAt } from './inventory.mjs';
import { c as calculatePrices, a as computeTotals } from './totals.mjs';

async function runOrderAction(event, orderId, action, minRole, fn) {
  var _a;
  const actor = await requireAdmin(event, minRole);
  const url = useServerConfig().databaseUrl;
  const deps = {
    db: useDb(),
    withTx: (f) => withTx(url, f),
    provider: usePaymentProvider,
    emit: (name, data) => emitEvent(name, data),
    actor: { id: actor.id, name: actor.type === "user" ? (_a = actor.name) != null ? _a : actor.email : "API key" }
  };
  try {
    const result = await fn(deps);
    await audit(event, actor, `order.${action}`, "order", orderId);
    return { order: await getAdminOrder(useDb(), orderId), result: result != null ? result : null };
  } catch (err) {
    if (err instanceof PaymentProviderError) throw apiError(502, "payment_provider_error", `${err.provider}: ${err.message}`);
    throw err;
  }
}

function deriveFulfillmentStatus(items, canceled = false) {
  if (canceled) return "canceled";
  const lines = items.filter((i) => i.requiresShipping && i.quantity > 0);
  if (!lines.length) return items.length ? "delivered" : "not_fulfilled";
  const total = lines.reduce((a, i) => a + i.quantity, 0);
  const sum = (k) => lines.reduce((a, i) => a + i[k], 0);
  const fulfilled = sum("fulfilledQuantity");
  const shipped = sum("shippedQuantity");
  const delivered = sum("deliveredQuantity");
  if (delivered >= total) return "delivered";
  if (delivered > 0) return "partially_delivered";
  if (shipped >= total) return "shipped";
  if (shipped > 0) return "partially_shipped";
  if (fulfilled >= total) return "fulfilled";
  if (fulfilled > 0) return "partially_fulfilled";
  return "not_fulfilled";
}
function derivePaymentStatus(p) {
  if (p.refunded > 0 && p.refunded >= p.captured && p.captured > 0) return "refunded";
  if (p.refunded > 0) return "partially_refunded";
  if (p.canceled && p.captured === 0) return "canceled";
  if (p.captured > 0 && p.captured >= p.total) return "captured";
  if (p.captured > 0) return "partially_captured";
  if (p.authorized > 0) return "authorized";
  if (p.awaitingManual) return "awaiting";
  return "not_paid";
}

async function loadOrder(db, id) {
  const [o] = await db.select().from(order).where(and(eq(order.id, id), isNull(order.deletedAt)));
  if (!o) throw notFound("Order");
  return o;
}
function assertActive(o) {
  if (o.status === "canceled") throw conflict("This order is canceled");
}
async function event(db, orderId, actor, type, message, tone = "neutral", data) {
  await db.insert(orderEvent).values({ orderId, type, message, tone, actorType: "user", actorId: actor.id, actorName: actor.name, data });
}
async function recomputeOrder(db, orderId) {
  const o = await loadOrder(db, orderId);
  const [items, payments] = await Promise.all([db.select().from(orderItem).where(eq(orderItem.orderId, orderId)), db.select().from(payment).where(eq(payment.orderId, orderId))]);
  const captured = payments.reduce((a, p) => a + p.capturedAmount, 0);
  const refunded = payments.reduce((a, p) => a + p.refundedAmount, 0);
  const authorized = payments.filter((p) => !p.canceledAt && p.providerId !== "manual").reduce((a, p) => a + p.amount, 0);
  const awaitingManual = payments.some((p) => p.providerId === "manual" && !p.canceledAt);
  const canceled = o.status === "canceled";
  const paymentStatus = derivePaymentStatus({ total: o.total, authorized, captured, refunded, awaitingManual, canceled });
  const fulfillmentStatus = deriveFulfillmentStatus(items, canceled);
  const done = !canceled && fulfillmentStatus === "delivered" && ["captured", "partially_refunded", "refunded"].includes(paymentStatus);
  await db.update(order).set({ paymentStatus, fulfillmentStatus, paidTotal: captured, refundedTotal: refunded, status: canceled ? "canceled" : done ? "completed" : o.status === "completed" ? "pending" : o.status }).where(eq(order.id, orderId));
  return { paymentStatus, fulfillmentStatus };
}
async function addNote(deps, orderId, message) {
  await loadOrder(deps.db, orderId);
  await event(deps.db, orderId, deps.actor, "note", message);
}
async function capturePayment(deps, orderId, amount) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  const payments = await deps.db.select().from(payment).where(and(eq(payment.orderId, orderId), isNull(payment.canceledAt))).orderBy(asc(payment.createdAt));
  const pay = payments.find((p) => p.capturedAmount < p.amount);
  if (!pay) throw conflict("Nothing left to capture");
  const capturable = pay.amount - pay.capturedAmount;
  const value = amount != null ? amount : capturable;
  if (value <= 0 || value > capturable) throw badRequest(`You can capture up to ${capturable}`, [{ path: "amount", message: "Too much" }]);
  const result = await (await deps.provider(pay.providerId)).capture(pay.data, pay.capturedAmount + value);
  await deps.withTx(async (tx) => {
    await tx.update(payment).set({ capturedAmount: sql`${payment.capturedAmount} + ${value}`, capturedAt: /* @__PURE__ */ new Date(), data: { ...pay.data, ...result.data } }).where(eq(payment.id, pay.id));
    await tx.update(paymentCollection).set({ capturedAmount: sql`${paymentCollection.capturedAmount} + ${value}` }).where(eq(paymentCollection.id, pay.paymentCollectionId));
    await tx.insert(orderTransaction).values({ orderId, paymentId: pay.id, kind: "capture", amount: value, currencyCode: pay.currencyCode, providerId: pay.providerId, reference: pay.providerReference });
    await event(tx, orderId, deps.actor, "payment.captured", pay.providerId === "manual" ? "Cash payment recorded" : "Payment captured", "ok", { amount: value });
    await recomputeOrder(tx, orderId);
  });
  await deps.emit("payment.captured", { id: orderId, amount: value });
}
async function recordPayment(deps, orderId, amount, note) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  await deps.withTx(async (tx) => {
    const [col] = await tx.insert(paymentCollection).values({ orderId, currencyCode: o.currencyCode, amount, capturedAmount: amount, status: "completed" }).returning();
    const [pay] = await tx.insert(payment).values({ paymentCollectionId: col.id, orderId, providerId: "manual", amount, currencyCode: o.currencyCode, capturedAmount: amount, capturedAt: /* @__PURE__ */ new Date(), data: { note } }).returning();
    await tx.insert(orderTransaction).values({ orderId, paymentId: pay.id, kind: "capture", amount, currencyCode: o.currencyCode, providerId: "manual", note });
    await event(tx, orderId, deps.actor, "payment.recorded", note ? `Payment recorded: ${note}` : "Payment recorded", "ok", { amount });
    await recomputeOrder(tx, orderId);
  });
}
async function refundPayment(deps, orderId, amount, opts = {}) {
  const o = await loadOrder(deps.db, orderId);
  const payments = await deps.db.select().from(payment).where(eq(payment.orderId, orderId)).orderBy(asc(payment.createdAt));
  const refundable = payments.reduce((a, p) => a + p.capturedAmount - p.refundedAmount, 0);
  if (amount <= 0 || amount > refundable) throw badRequest(refundable ? `You can refund up to ${refundable}` : "Nothing has been captured yet", [{ path: "amount", message: "Too much" }]);
  let left = amount;
  const plan = [];
  for (const pay of [...payments].reverse()) {
    if (left <= 0) break;
    const value = Math.min(left, pay.capturedAmount - pay.refundedAmount);
    if (value <= 0) continue;
    const { reference } = await (await deps.provider(pay.providerId)).refund(pay.data, value);
    plan.push({ pay, value, reference });
    left -= value;
  }
  await deps.withTx(async (tx) => {
    for (const { pay, value, reference } of plan) {
      await tx.update(payment).set({ refundedAmount: sql`${payment.refundedAmount} + ${value}` }).where(eq(payment.id, pay.id));
      await tx.update(paymentCollection).set({ refundedAmount: sql`${paymentCollection.refundedAmount} + ${value}` }).where(eq(paymentCollection.id, pay.paymentCollectionId));
      await tx.insert(refund).values({ orderId, paymentId: pay.id, returnId: opts.returnId, amount: value, currencyCode: o.currencyCode, reason: opts.reason, note: opts.note, providerReference: reference, createdBy: deps.actor.id });
      await tx.insert(orderTransaction).values({ orderId, paymentId: pay.id, kind: "refund", amount: -value, currencyCode: o.currencyCode, providerId: pay.providerId, reference, note: opts.note });
    }
    await event(tx, orderId, deps.actor, "payment.refunded", `Refunded${opts.reason ? ` (${opts.reason})` : ""}`, "neutral", { amount });
    await recomputeOrder(tx, orderId);
  });
  await deps.emit("payment.refunded", { id: orderId, amount });
}
async function inventoryItemFor(db, variantId) {
  if (!variantId) return null;
  const [row] = await db.select({ id: inventoryItem.id, manage: productVariant.manageInventory }).from(inventoryItem).innerJoin(productVariant, eq(productVariant.id, inventoryItem.variantId)).where(eq(inventoryItem.variantId, variantId));
  return (row == null ? void 0 : row.manage) ? row.id : null;
}
async function pickStock(tx, orderItemId, inventoryItemId, locationId, qty) {
  const reservations = await tx.select().from(reservation).where(eq(reservation.orderItemId, orderItemId));
  let left = qty;
  for (const r of [...reservations].sort((a, b) => Number(b.locationId === locationId) - Number(a.locationId === locationId))) {
    if (left <= 0) break;
    const take = Math.min(left, r.quantity);
    if (r.locationId === locationId) {
      await consumeReservedAt(tx, inventoryItemId, locationId, take);
    } else {
      await releaseAt(tx, inventoryItemId, r.locationId, take);
      if (!await tryReserveAt(tx, inventoryItemId, locationId, take)) throw apiError(409, "insufficient_inventory", "Not enough stock at this location");
      await consumeReservedAt(tx, inventoryItemId, locationId, take);
    }
    if (take === r.quantity) await tx.delete(reservation).where(eq(reservation.id, r.id));
    else await tx.update(reservation).set({ quantity: r.quantity - take }).where(eq(reservation.id, r.id));
    left -= take;
  }
  if (left > 0) {
    if (!await tryReserveAt(tx, inventoryItemId, locationId, left)) throw apiError(409, "insufficient_inventory", "Not enough stock at this location");
    await consumeReservedAt(tx, inventoryItemId, locationId, left);
  }
}
async function createFulfillment(deps, orderId, input) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  const id = await deps.withTx(async (tx) => {
    const items = await tx.select().from(orderItem).where(eq(orderItem.orderId, orderId));
    const lines = input.items.filter((i) => i.quantity > 0);
    if (!lines.length) throw badRequest("Choose at least one item to fulfill");
    for (const l of lines) {
      const item = items.find((i) => i.id === l.itemId);
      if (!item) throw badRequest("Unknown item");
      if (l.quantity > item.quantity - item.fulfilledQuantity) throw badRequest(`Only ${item.quantity - item.fulfilledQuantity} of ${item.title} left to fulfill`);
    }
    const [loc] = await tx.select({ id: stockLocation.id, name: stockLocation.name }).from(stockLocation).where(and(eq(stockLocation.id, input.locationId), isNull(stockLocation.deletedAt)));
    if (!loc) throw badRequest("Unknown location");
    const [ful] = await tx.insert(fulfillment).values({ orderId, locationId: loc.id, packedAt: /* @__PURE__ */ new Date() }).returning({ id: fulfillment.id });
    for (const l of lines) {
      const item = items.find((i) => i.id === l.itemId);
      const inv = await inventoryItemFor(tx, item.variantId);
      if (inv) await pickStock(tx, item.id, inv, loc.id, l.quantity);
      await tx.insert(fulfillmentItem).values({ fulfillmentId: ful.id, orderItemId: item.id, inventoryItemId: inv, title: item.title, sku: item.sku, quantity: l.quantity });
      await tx.update(orderItem).set({ fulfilledQuantity: sql`${orderItem.fulfilledQuantity} + ${l.quantity}` }).where(eq(orderItem.id, item.id));
    }
    await event(tx, orderId, deps.actor, "fulfillment.created", `Fulfillment created from ${loc.name}`, "info", { fulfillmentId: ful.id });
    await recomputeOrder(tx, orderId);
    return ful.id;
  });
  await deps.emit("order.fulfilled", { id: orderId, fulfillmentId: id });
  return id;
}
async function loadFulfillment(db, orderId, fulfillmentId) {
  const [f] = await db.select().from(fulfillment).where(and(eq(fulfillment.id, fulfillmentId), eq(fulfillment.orderId, orderId)));
  if (!f) throw notFound("Fulfillment");
  if (f.canceledAt) throw conflict("This fulfillment was canceled");
  return f;
}
async function shipFulfillment(deps, orderId, fulfillmentId, tracking) {
  const f = await loadFulfillment(deps.db, orderId, fulfillmentId);
  if (f.shippedAt) throw conflict("Already shipped");
  await deps.withTx(async (tx) => {
    const fItems = await tx.select().from(fulfillmentItem).where(eq(fulfillmentItem.fulfillmentId, f.id));
    await tx.update(fulfillment).set({ shippedAt: /* @__PURE__ */ new Date() }).where(eq(fulfillment.id, f.id));
    for (const i of fItems) await tx.update(orderItem).set({ shippedQuantity: sql`${orderItem.shippedQuantity} + ${i.quantity}` }).where(eq(orderItem.id, i.orderItemId));
    if (tracking.length) await tx.insert(fulfillmentTracking).values(tracking.map((x) => {
      var _a, _b;
      return { fulfillmentId: f.id, trackingNumber: x.number, carrier: (_a = x.carrier) != null ? _a : null, trackingUrl: (_b = x.url) != null ? _b : null };
    }));
    await event(tx, orderId, deps.actor, "fulfillment.shipped", tracking.length ? `Shipped \xB7 ${tracking.map((x) => x.number).join(", ")}` : "Marked as shipped", "info");
    await recomputeOrder(tx, orderId);
  });
  await deps.emit("order.shipped", { id: orderId, fulfillmentId });
}
async function deliverFulfillment(deps, orderId, fulfillmentId) {
  const f = await loadFulfillment(deps.db, orderId, fulfillmentId);
  if (f.deliveredAt) throw conflict("Already delivered");
  await deps.withTx(async (tx) => {
    var _a;
    const fItems = await tx.select().from(fulfillmentItem).where(eq(fulfillmentItem.fulfillmentId, f.id));
    await tx.update(fulfillment).set({ deliveredAt: /* @__PURE__ */ new Date(), shippedAt: (_a = f.shippedAt) != null ? _a : /* @__PURE__ */ new Date() }).where(eq(fulfillment.id, f.id));
    for (const i of fItems) {
      await tx.update(orderItem).set({ deliveredQuantity: sql`${orderItem.deliveredQuantity} + ${i.quantity}`, ...f.shippedAt ? {} : { shippedQuantity: sql`${orderItem.shippedQuantity} + ${i.quantity}` } }).where(eq(orderItem.id, i.orderItemId));
    }
    await event(tx, orderId, deps.actor, "fulfillment.delivered", "Marked as delivered", "ok");
    await recomputeOrder(tx, orderId);
  });
  await deps.emit("order.delivered", { id: orderId, fulfillmentId });
}
async function cancelFulfillment(deps, orderId, fulfillmentId) {
  const f = await loadFulfillment(deps.db, orderId, fulfillmentId);
  if (f.shippedAt) throw conflict("Shipped fulfillments can't be canceled; create a return instead");
  await deps.withTx(async (tx) => {
    const fItems = await tx.select().from(fulfillmentItem).where(eq(fulfillmentItem.fulfillmentId, f.id));
    for (const i of fItems) {
      if (i.inventoryItemId) {
        await restockAt(tx, i.inventoryItemId, f.locationId, i.quantity);
        await tryReserveAt(tx, i.inventoryItemId, f.locationId, i.quantity, true);
        await tx.insert(reservation).values({ inventoryItemId: i.inventoryItemId, locationId: f.locationId, quantity: i.quantity, orderId, orderItemId: i.orderItemId, description: "Fulfillment canceled" });
      }
      await tx.update(orderItem).set({ fulfilledQuantity: sql`greatest(${orderItem.fulfilledQuantity} - ${i.quantity}, 0)` }).where(eq(orderItem.id, i.orderItemId));
    }
    await tx.update(fulfillment).set({ canceledAt: /* @__PURE__ */ new Date() }).where(eq(fulfillment.id, f.id));
    await event(tx, orderId, deps.actor, "fulfillment.canceled", "Fulfillment canceled", "neutral");
    await recomputeOrder(tx, orderId);
  });
}
async function cancelOrder(deps, orderId, reason) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  const items = await deps.db.select().from(orderItem).where(eq(orderItem.orderId, orderId));
  if (items.some((i) => i.shippedQuantity > 0)) throw conflict("Part of this order has shipped. Create a return instead.");
  const openFulfillments = await deps.db.select({ id: fulfillment.id }).from(fulfillment).where(and(eq(fulfillment.orderId, orderId), isNull(fulfillment.canceledAt)));
  for (const f of openFulfillments) await cancelFulfillment(deps, orderId, f.id);
  const payments = await deps.db.select().from(payment).where(and(eq(payment.orderId, orderId), isNull(payment.canceledAt)));
  const refundable = payments.reduce((a, p) => a + p.capturedAmount - p.refundedAmount, 0);
  if (refundable > 0) await refundPayment(deps, orderId, refundable, { reason: "canceled" });
  for (const p of payments.filter((x) => x.capturedAmount === 0)) await (await deps.provider(p.providerId)).cancel(p.data);
  await deps.withTx(async (tx) => {
    const reservations = await tx.select().from(reservation).where(eq(reservation.orderId, orderId));
    for (const r of reservations) await releaseAt(tx, r.inventoryItemId, r.locationId, r.quantity);
    if (reservations.length) await tx.delete(reservation).where(inArray(reservation.id, reservations.map((r) => r.id)));
    await tx.update(payment).set({ canceledAt: /* @__PURE__ */ new Date() }).where(and(eq(payment.orderId, orderId), eq(payment.capturedAmount, 0)));
    await tx.update(order).set({ status: "canceled", canceledAt: /* @__PURE__ */ new Date() }).where(eq(order.id, orderId));
    await event(tx, orderId, deps.actor, "order.canceled", reason ? `Order canceled: ${reason}` : "Order canceled", "neutral");
    await recomputeOrder(tx, orderId);
  });
  await deps.emit("order.canceled", { id: orderId });
}
async function requestReturn(deps, orderId, input, exchangeId) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  const id = await deps.withTx(async (tx) => {
    var _a, _b;
    const items = await tx.select().from(orderItem).where(eq(orderItem.orderId, orderId));
    const pending = await tx.select({ orderItemId: returnItem.orderItemId, quantity: returnItem.quantity }).from(returnItem).innerJoin(orderReturn, eq(orderReturn.id, returnItem.returnId)).where(and(eq(orderReturn.orderId, orderId), eq(orderReturn.status, "requested")));
    const lines = input.items.filter((i) => i.quantity > 0);
    if (!lines.length) throw badRequest("Choose at least one item to return");
    let value = 0;
    for (const l of lines) {
      const item = items.find((i) => i.id === l.itemId);
      if (!item) throw badRequest("Unknown item");
      const open = pending.filter((p) => p.orderItemId === item.id).reduce((a, p) => a + p.quantity, 0);
      const returnable = item.fulfilledQuantity - item.returnedQuantity - open;
      if (l.quantity > returnable) throw badRequest(`Only ${Math.max(0, returnable)} of ${item.title} can be returned`);
      value += divRound(item.total * l.quantity, item.quantity);
    }
    const [ret] = await tx.insert(orderReturn).values({ orderId, exchangeId, locationId: (_a = input.locationId) != null ? _a : null, refundAmount: value, note: (_b = input.note) != null ? _b : null }).returning({ id: orderReturn.id });
    await tx.insert(returnItem).values(lines.map((l) => {
      var _a2, _b2;
      return { returnId: ret.id, orderItemId: l.itemId, quantity: l.quantity, reasonId: (_a2 = l.reasonId) != null ? _a2 : null, note: (_b2 = l.note) != null ? _b2 : null };
    }));
    await event(tx, orderId, deps.actor, "return.requested", `Return requested for ${lines.reduce((a, l) => a + l.quantity, 0)} item(s)`, "warn", { returnId: ret.id });
    return ret.id;
  });
  await deps.emit("return.requested", { id: orderId, returnId: id });
  return id;
}
async function receiveReturn(deps, orderId, returnId, input) {
  var _a;
  const [ret] = await deps.db.select().from(orderReturn).where(and(eq(orderReturn.id, returnId), eq(orderReturn.orderId, orderId)));
  if (!ret) throw notFound("Return");
  if (ret.status !== "requested") throw conflict(`This return is already ${ret.status}`);
  const [loc] = await deps.db.select({ id: stockLocation.id, name: stockLocation.name }).from(stockLocation).where(eq(stockLocation.id, input.locationId));
  if (!loc) throw badRequest("Unknown location");
  let refundValue = 0;
  await deps.withTx(async (tx) => {
    var _a2, _b, _c, _d;
    const rItems = await tx.select().from(returnItem).where(eq(returnItem.returnId, returnId));
    const items = await tx.select().from(orderItem).where(inArray(orderItem.id, rItems.map((r) => r.orderItemId)));
    for (const r of rItems) {
      const qty = Math.min(r.quantity, (_c = (_b = (_a2 = input.items) == null ? void 0 : _a2.find((x) => x.returnItemId === r.id)) == null ? void 0 : _b.quantity) != null ? _c : r.quantity);
      const item = items.find((i) => i.id === r.orderItemId);
      const inv = await inventoryItemFor(tx, item.variantId);
      if (inv && qty > 0) await restockAt(tx, inv, loc.id, qty);
      await tx.update(returnItem).set({ receivedQuantity: qty }).where(eq(returnItem.id, r.id));
      await tx.update(orderItem).set({ returnedQuantity: sql`${orderItem.returnedQuantity} + ${qty}` }).where(eq(orderItem.id, item.id));
      refundValue += divRound(item.total * qty, item.quantity);
    }
    await tx.update(orderReturn).set({ status: "received", receivedAt: /* @__PURE__ */ new Date(), locationId: loc.id, refundAmount: (_d = input.refundAmount) != null ? _d : refundValue }).where(eq(orderReturn.id, returnId));
    await event(tx, orderId, deps.actor, "return.received", `Return received at ${loc.name}`, "neutral", { returnId });
  });
  const refund = (_a = input.refundAmount) != null ? _a : refundValue;
  if (ret.exchangeId) await completeExchange(deps, orderId, ret.exchangeId, refund);
  else if (input.refund && refund > 0) await refundPayment(deps, orderId, refund, { reason: "return", returnId });
  await deps.withTx((tx) => recomputeOrder(tx, orderId));
  await deps.emit("return.received", { id: orderId, returnId });
}
async function cancelReturn(deps, orderId, returnId) {
  const [row] = await deps.db.update(orderReturn).set({ status: "canceled" }).where(and(eq(orderReturn.id, returnId), eq(orderReturn.orderId, orderId), eq(orderReturn.status, "requested"))).returning({ exchangeId: orderReturn.exchangeId });
  if (!row) throw conflict("Only requested returns can be canceled");
  if (row.exchangeId) await deps.db.update(exchange).set({ status: "canceled" }).where(eq(exchange.id, row.exchangeId));
  await event(deps.db, orderId, deps.actor, "return.canceled", "Return canceled");
}
async function createExchange(deps, orderId, input) {
  var _a, _b;
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  if (!input.newItems.length) throw badRequest("Add at least one replacement item");
  const prices = await calculatePrices(deps.db, input.newItems.map((i) => i.variantId), { regionId: o.regionId, currencyCode: o.currencyCode });
  const variants = await deps.db.select({ id: productVariant.id, title: productVariant.title, productTitle: product.title }).from(productVariant).innerJoin(product, eq(product.id, productVariant.productId)).where(inArray(productVariant.id, input.newItems.map((i) => i.variantId)));
  const newLines = input.newItems.map((n) => {
    const v = variants.find((x) => x.id === n.variantId);
    const p = prices.get(n.variantId);
    if (!v || !p) throw badRequest("A replacement item has no price in this order\u2019s currency");
    return { variantId: n.variantId, title: `${v.productTitle} \xB7 ${v.title}`, quantity: n.quantity, unitPrice: p.amount };
  });
  const newTotal = newLines.reduce((a, l) => a + l.unitPrice * l.quantity, 0);
  const [ex] = await deps.db.insert(exchange).values({ orderId, note: (_a = input.note) != null ? _a : null }).returning({ id: exchange.id });
  const returnId = await requestReturn(deps, orderId, { items: input.returnItems, locationId: input.locationId, note: input.note }, ex.id);
  const [ret] = await deps.db.select({ refundAmount: orderReturn.refundAmount }).from(orderReturn).where(eq(orderReturn.id, returnId));
  const differenceDue = newTotal - ((_b = ret == null ? void 0 : ret.refundAmount) != null ? _b : 0);
  await deps.db.update(exchange).set({ returnId, differenceDue }).where(eq(exchange.id, ex.id));
  await deps.db.insert(exchangeItem).values(newLines.map((l) => ({ exchangeId: ex.id, ...l })));
  await event(deps.db, orderId, deps.actor, "exchange.created", `Exchange created \xB7 difference ${differenceDue >= 0 ? "due" : "to refund"}: ${Math.abs(differenceDue)}`, "warn", { exchangeId: ex.id, differenceDue });
  await deps.emit("exchange.created", { id: orderId, exchangeId: ex.id });
  return ex.id;
}
async function completeExchange(deps, orderId, exchangeId, returnValue) {
  const [ex] = await deps.db.select().from(exchange).where(eq(exchange.id, exchangeId));
  if (!ex || ex.status !== "requested") return;
  const xItems = await deps.db.select().from(exchangeItem).where(eq(exchangeItem.exchangeId, exchangeId));
  const o = await loadOrder(deps.db, orderId);
  const newTotal = xItems.reduce((a, i) => a + i.unitPrice * i.quantity, 0);
  const difference = newTotal - returnValue;
  await deps.withTx(async (tx) => {
    var _a, _b, _c, _d;
    const [rate] = await tx.select({ rateBps: taxRate.rateBps }).from(taxRate).where(and(eq(taxRate.regionId, o.regionId), eq(taxRate.isDefault, true), isNull(taxRate.deletedAt)));
    for (const x of xItems) {
      const lt = computeTotals({ items: [{ id: x.id, unitPrice: x.unitPrice, quantity: x.quantity, taxRateBps: (_a = rate == null ? void 0 : rate.rateBps) != null ? _a : 0, isTaxInclusive: o.isTaxInclusive }] }).items[0];
      const [variant] = await tx.select({ productId: productVariant.productId, sku: productVariant.sku }).from(productVariant).where(eq(productVariant.id, x.variantId));
      const [item] = await tx.insert(orderItem).values({ orderId, variantId: x.variantId, productId: (_b = variant == null ? void 0 : variant.productId) != null ? _b : null, title: x.title, sku: (_c = variant == null ? void 0 : variant.sku) != null ? _c : null, quantity: x.quantity, unitPrice: x.unitPrice, subtotal: lt.subtotal, taxTotal: lt.taxTotal, total: lt.total, taxRateBps: (_d = rate == null ? void 0 : rate.rateBps) != null ? _d : 0, isTaxInclusive: o.isTaxInclusive, metadata: { exchangeId } }).returning({ id: orderItem.id });
      const inv = await inventoryItemFor(tx, x.variantId);
      if (inv) {
        const [loc] = await tx.select({ id: store.defaultLocationId }).from(store).limit(1);
        if ((loc == null ? void 0 : loc.id) && await tryReserveAt(tx, inv, loc.id, x.quantity, true)) {
          await tx.insert(reservation).values({ inventoryItemId: inv, locationId: loc.id, quantity: x.quantity, orderId, orderItemId: item.id, description: "Exchange" });
        }
      }
    }
    await tx.update(order).set({ total: sql`${order.total} + ${difference}`, itemSubtotal: sql`${order.itemSubtotal} + ${newTotal}` }).where(eq(order.id, orderId));
    await tx.update(exchange).set({ status: "completed", differenceDue: difference }).where(eq(exchange.id, exchangeId));
    if (difference !== 0) await tx.insert(orderTransaction).values({ orderId, kind: "difference", amount: difference, currencyCode: o.currencyCode, note: "Exchange difference" });
    await event(tx, orderId, deps.actor, "exchange.completed", difference > 0 ? `Exchange completed \xB7 ${difference} due from customer` : difference < 0 ? `Exchange completed \xB7 ${-difference} to refund` : "Exchange completed", "info", { exchangeId });
  });
  if (difference < 0) await refundPayment(deps, orderId, -difference, { reason: "exchange" }).catch(() => void 0);
}
async function previewEdit(db, o, actions) {
  var _a;
  const items = await db.select().from(orderItem).where(eq(orderItem.orderId, o.id));
  const lines = items.map((i) => ({ itemId: i.id, variantId: i.variantId, title: i.title, quantity: i.quantity, unitPrice: i.unitPrice, discountPerUnit: i.quantity ? Math.floor(i.discountTotal / i.quantity) : 0, taxRateBps: i.taxRateBps }));
  const [rate] = await db.select({ rateBps: taxRate.rateBps }).from(taxRate).where(and(eq(taxRate.regionId, o.regionId), eq(taxRate.isDefault, true), isNull(taxRate.deletedAt)));
  for (const a of actions) {
    if (a.action === "item_add") {
      const price = (await calculatePrices(db, [a.variantId], { regionId: o.regionId, currencyCode: o.currencyCode, quantity: a.quantity })).get(a.variantId);
      const [v] = await db.select({ title: productVariant.title, productTitle: product.title }).from(productVariant).innerJoin(product, eq(product.id, productVariant.productId)).where(eq(productVariant.id, a.variantId));
      if (!price || !v) throw badRequest("That variant has no price in this order\u2019s currency");
      lines.push({ variantId: a.variantId, title: v.productTitle, quantity: a.quantity, unitPrice: price.amount, discountPerUnit: 0, taxRateBps: (_a = rate == null ? void 0 : rate.rateBps) != null ? _a : 0 });
      continue;
    }
    const line = lines.find((l) => l.itemId === a.itemId);
    const item = items.find((i) => i.id === a.itemId);
    if (!line || !item) throw badRequest("Unknown item");
    const qty = a.action === "item_remove" ? 0 : a.quantity;
    if (qty < item.fulfilledQuantity) throw badRequest(`${item.title}: ${item.fulfilledQuantity} already fulfilled`);
    line.quantity = qty;
  }
  const shipping = await db.select().from(orderShippingMethod).where(eq(orderShippingMethod.orderId, o.id));
  const totals = computeTotals({
    items: lines.map((l, idx) => ({ id: String(idx), unitPrice: l.unitPrice, quantity: l.quantity, taxRateBps: l.taxRateBps, isTaxInclusive: o.isTaxInclusive, discount: l.discountPerUnit * l.quantity })),
    shippingMethods: shipping.map((s) => {
      var _a2, _b;
      return { id: s.id, amount: s.amount, taxRateBps: (_b = (_a2 = lines[0]) == null ? void 0 : _a2.taxRateBps) != null ? _b : 0, isTaxInclusive: o.isTaxInclusive, discount: s.discountTotal };
    })
  });
  return { lines, totals, items };
}
async function proposeEdit(deps, orderId, actions, note) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  if (!actions.length) throw badRequest("Make at least one change");
  const [open] = await deps.db.select({ id: orderChange.id }).from(orderChange).where(and(eq(orderChange.orderId, orderId), eq(orderChange.status, "proposed")));
  if (open) throw conflict("This order already has a proposed edit. Confirm or decline it first.");
  const { totals } = await previewEdit(deps.db, o, actions);
  const differenceDue = totals.total - o.total;
  const [change] = await deps.db.insert(orderChange).values({ orderId, version: o.version + 1, type: "edit", actions, differenceDue, note: note != null ? note : null, createdBy: deps.actor.id }).returning();
  await event(deps.db, orderId, deps.actor, "edit.proposed", `Edit proposed \xB7 new total ${totals.total}`, "warn", { changeId: change.id, differenceDue });
  return { change, newTotal: totals.total, differenceDue };
}
async function confirmEdit(deps, orderId, changeId) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  const [change] = await deps.db.select().from(orderChange).where(and(eq(orderChange.id, changeId), eq(orderChange.orderId, orderId)));
  if (!change || change.status !== "proposed") throw conflict("This edit is no longer open");
  const { lines, totals, items } = await previewEdit(deps.db, o, change.actions);
  const difference = totals.total - o.total;
  await deps.withTx(async (tx) => {
    var _a, _b, _c;
    await tx.insert(orderVersion).values({ orderId, version: o.version, snapshot: { order: o, items } });
    for (const [idx, l] of lines.entries()) {
      const lt = totals.items[idx];
      if (l.itemId) {
        const prev = items.find((i) => i.id === l.itemId);
        if (prev.quantity === l.quantity) continue;
        await tx.update(orderItem).set({ quantity: l.quantity, subtotal: lt.subtotal, discountTotal: lt.discountTotal, taxTotal: lt.taxTotal, total: lt.total }).where(eq(orderItem.id, l.itemId));
        const inv = await inventoryItemFor(tx, prev.variantId);
        if (inv && l.quantity < prev.quantity) {
          let release = Math.min(prev.quantity - l.quantity, prev.quantity - prev.fulfilledQuantity);
          for (const r of await tx.select().from(reservation).where(eq(reservation.orderItemId, l.itemId))) {
            if (release <= 0) break;
            const take = Math.min(release, r.quantity);
            await releaseAt(tx, inv, r.locationId, take);
            if (take === r.quantity) await tx.delete(reservation).where(eq(reservation.id, r.id));
            else await tx.update(reservation).set({ quantity: r.quantity - take }).where(eq(reservation.id, r.id));
            release -= take;
          }
        } else if (inv && l.quantity > prev.quantity) {
          await reserveForItem(tx, inv, orderId, l.itemId, l.quantity - prev.quantity);
        }
      } else {
        const [variant] = await tx.select({ productId: productVariant.productId, sku: productVariant.sku, title: productVariant.title }).from(productVariant).where(eq(productVariant.id, l.variantId));
        const [item] = await tx.insert(orderItem).values({ orderId, variantId: l.variantId, productId: (_a = variant == null ? void 0 : variant.productId) != null ? _a : null, title: l.title, variantTitle: (_b = variant == null ? void 0 : variant.title) != null ? _b : null, sku: (_c = variant == null ? void 0 : variant.sku) != null ? _c : null, quantity: l.quantity, unitPrice: l.unitPrice, subtotal: lt.subtotal, taxTotal: lt.taxTotal, total: lt.total, taxRateBps: l.taxRateBps, isTaxInclusive: o.isTaxInclusive }).returning({ id: orderItem.id });
        const inv = await inventoryItemFor(tx, l.variantId);
        if (inv) await reserveForItem(tx, inv, orderId, item.id, l.quantity);
      }
    }
    await tx.update(order).set({ version: o.version + 1, itemSubtotal: totals.itemSubtotal, subtotal: totals.subtotal, discountTotal: totals.discountTotal, taxTotal: totals.taxTotal, total: totals.total }).where(eq(order.id, orderId));
    await tx.update(orderChange).set({ status: "confirmed", confirmedAt: /* @__PURE__ */ new Date(), confirmedBy: deps.actor.id, differenceDue: difference }).where(eq(orderChange.id, changeId));
    if (difference !== 0) await tx.insert(orderTransaction).values({ orderId, kind: "difference", amount: difference, currencyCode: o.currencyCode, note: `Order edit v${o.version + 1}` });
    await event(tx, orderId, deps.actor, "edit.confirmed", `Order edited (v${o.version + 1})${difference > 0 ? ` \xB7 ${difference} due` : difference < 0 ? ` \xB7 ${-difference} to refund` : ""}`, "info", { changeId, difference });
    await recomputeOrder(tx, orderId);
  });
  if (difference < 0) {
    const payments = await deps.db.select().from(payment).where(eq(payment.orderId, orderId));
    const netPaid = payments.reduce((a, p) => a + p.capturedAmount - p.refundedAmount, 0);
    const overpaid = netPaid - totals.total;
    if (overpaid > 0) await refundPayment(deps, orderId, overpaid, { reason: "order edit" });
  }
  await deps.emit("order.updated", { id: orderId, version: o.version + 1 });
}
async function reserveForItem(tx, inventoryItemId, orderId, orderItemId, qty) {
  const [loc] = await tx.select({ id: store.defaultLocationId }).from(store).limit(1);
  const levels = await tx.select({ locationId: inventoryLevel.locationId }).from(inventoryLevel).where(eq(inventoryLevel.inventoryItemId, inventoryItemId));
  const ordered = [...levels].sort((a, b) => Number(b.locationId === (loc == null ? void 0 : loc.id)) - Number(a.locationId === (loc == null ? void 0 : loc.id)));
  for (const l of ordered) {
    if (await tryReserveAt(tx, inventoryItemId, l.locationId, qty)) {
      await tx.insert(reservation).values({ inventoryItemId, locationId: l.locationId, quantity: qty, orderId, orderItemId, description: "Order edit" });
      return;
    }
  }
  throw apiError(409, "insufficient_inventory", "Not enough stock for the edited quantity");
}
async function declineEdit(deps, orderId, changeId) {
  const [row] = await deps.db.update(orderChange).set({ status: "declined" }).where(and(eq(orderChange.id, changeId), eq(orderChange.orderId, orderId), eq(orderChange.status, "proposed"))).returning({ id: orderChange.id });
  if (!row) throw conflict("This edit is no longer open");
  await event(deps.db, orderId, deps.actor, "edit.declined", "Edit declined");
}
async function allocateStock(deps, orderId) {
  const o = await loadOrder(deps.db, orderId);
  assertActive(o);
  let allocated = 0;
  const short = [];
  await deps.withTx(async (tx) => {
    const items = await tx.select().from(orderItem).where(eq(orderItem.orderId, orderId));
    const reservations = await tx.select().from(reservation).where(eq(reservation.orderId, orderId));
    for (const item of items) {
      const need = item.quantity - item.fulfilledQuantity - reservations.filter((r) => r.orderItemId === item.id).reduce((a, r) => a + r.quantity, 0);
      if (need <= 0) continue;
      const inv = await inventoryItemFor(tx, item.variantId);
      if (!inv) continue;
      try {
        await reserveForItem(tx, inv, orderId, item.id, need);
        allocated += need;
      } catch {
        short.push({ title: `${item.title}${item.variantTitle ? ` \xB7 ${item.variantTitle}` : ""}`, quantity: need });
      }
    }
    await event(tx, orderId, deps.actor, "stock.allocated", allocated ? `Allocated ${allocated} unit(s)` : "All items already allocated", short.length ? "warn" : "info", { short });
  });
  return { allocated, short };
}

export { allocateStock as a, capturePayment as b, cancelOrder as c, confirmEdit as d, declineEdit as e, createExchange as f, cancelFulfillment as g, deliverFulfillment as h, createFulfillment as i, addNote as j, recordPayment as k, refundPayment as l, cancelReturn as m, receiveReturn as n, requestReturn as o, proposeEdit as p, runOrderAction as r, shipFulfillment as s };
//# sourceMappingURL=order-actions.mjs.map
