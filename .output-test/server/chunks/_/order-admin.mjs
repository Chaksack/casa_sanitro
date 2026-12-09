import { and, eq, isNull, asc, desc, inArray, count, or, ilike, sql, ne, gte, lt } from 'drizzle-orm';
import { Q as order, n as notFound, T as orderItem, a2 as orderShippingMethod, Y as payment, Z as orderTransaction, au as stockLocation, aD as fulfillment, aE as orderReturn, ai as exchange, aF as refund, _ as orderEvent, aG as orderChange, r as region, s as salesChannel, aH as fulfillmentItem, aI as fulfillmentTracking, aJ as returnItem, aK as exchangeItem, W as reservation, aL as returnReason, x as customer, t as customerGroup, w as customerGroupMember } from '../nitro/nitro.mjs';

function tabFilter(tab) {
  switch (tab) {
    case "unfulfilled":
      return and(ne(order.status, "canceled"), inArray(order.fulfillmentStatus, ["not_fulfilled", "partially_fulfilled"]));
    case "unpaid":
      return and(ne(order.status, "canceled"), inArray(order.paymentStatus, ["not_paid", "awaiting", "authorized", "requires_action", "partially_captured"]));
    case "returns":
      return or(
        inArray(order.paymentStatus, ["refunded", "partially_refunded"]),
        sql`exists (select 1 from ${orderReturn} r where r.order_id = "order"."id" and r.status <> 'canceled')`,
        sql`exists (select 1 from ${exchange} x where x.order_id = "order"."id" and x.status <> 'canceled')`
      );
    default:
      return void 0;
  }
}
async function listAdminOrders(db, q) {
  const base = [isNull(order.deletedAt), eq(order.isDraft, false)];
  if (q.q) {
    const term = q.q.trim().replace(/^#/, "");
    const like = `%${term.replace(/[%_]/g, "\\$&")}%`;
    base.push(
      or(
        /^\d+$/.test(term) ? eq(order.displayId, Number(term)) : void 0,
        ilike(order.email, like),
        ilike(sql`coalesce(${customer.firstName}, '') || ' ' || coalesce(${customer.lastName}, '')`, like)
      )
    );
  }
  if (q.salesChannelId) base.push(eq(order.salesChannelId, q.salesChannelId));
  if (q.regionId) base.push(eq(order.regionId, q.regionId));
  if (q.paymentStatus) base.push(eq(order.paymentStatus, q.paymentStatus));
  if (q.fulfillmentStatus) base.push(eq(order.fulfillmentStatus, q.fulfillmentStatus));
  const where = and(...base, tabFilter(q.tab));
  const order$1 = { newest: [desc(order.createdAt)], oldest: [asc(order.createdAt)], total_desc: [desc(order.total)], total_asc: [asc(order.total)] }[q.order];
  const counted = (tab) => db.select({ value: count() }).from(order).leftJoin(customer, eq(customer.id, order.customerId)).where(and(...base, tabFilter(tab))).then((r) => {
    var _a, _b;
    return (_b = (_a = r[0]) == null ? void 0 : _a.value) != null ? _b : 0;
  });
  const [rows, all, unfulfilled, unpaid, returns] = await Promise.all([
    db.select({
      id: order.id,
      displayId: order.displayId,
      createdAt: order.createdAt,
      email: order.email,
      status: order.status,
      paymentStatus: order.paymentStatus,
      fulfillmentStatus: order.fulfillmentStatus,
      total: order.total,
      currencyCode: order.currencyCode,
      customerId: order.customerId,
      firstName: customer.firstName,
      lastName: customer.lastName,
      salesChannel: salesChannel.name
    }).from(order).leftJoin(customer, eq(customer.id, order.customerId)).leftJoin(salesChannel, eq(salesChannel.id, order.salesChannelId)).where(where).orderBy(...order$1, desc(order.displayId)).limit(q.limit).offset(q.offset),
    counted("all"),
    counted("unfulfilled"),
    counted("unpaid"),
    counted("returns")
  ]);
  const total = { all, unfulfilled, unpaid, returns }[q.tab];
  return {
    data: rows.map((r) => ({ ...r, customerName: [r.firstName, r.lastName].filter(Boolean).join(" ") || null })),
    count: total,
    tabs: { all, unfulfilled, unpaid, returns }
  };
}
async function orderStats(db, currencyCode, now = /* @__PURE__ */ new Date()) {
  var _a, _b;
  const day = 864e5;
  const start = new Date(now.getTime() - 30 * day);
  const prevStart = new Date(now.getTime() - 60 * day);
  const window = (from, to) => db.select({
    orders: sql`count(*)::int`,
    gross: sql`coalesce(sum(${order.total}) filter (where ${order.currencyCode} = ${currencyCode}), 0)::int`,
    currencyOrders: sql`(count(*) filter (where ${order.currencyCode} = ${currencyCode}))::int`
  }).from(order).where(and(isNull(order.deletedAt), eq(order.isDraft, false), ne(order.status, "canceled"), gte(order.createdAt, from), lt(order.createdAt, to))).then((r) => {
    var _a2;
    return (_a2 = r[0]) != null ? _a2 : { orders: 0, gross: 0, currencyOrders: 0 };
  });
  const [cur, prev, [awaiting], [oldest]] = await Promise.all([
    window(start, now),
    window(prevStart, start),
    db.select({ value: count() }).from(order).where(and(isNull(order.deletedAt), eq(order.isDraft, false), ne(order.status, "canceled"), inArray(order.fulfillmentStatus, ["not_fulfilled", "partially_fulfilled"]))),
    db.select({ createdAt: order.createdAt }).from(order).where(and(isNull(order.deletedAt), eq(order.isDraft, false), ne(order.status, "canceled"), inArray(order.fulfillmentStatus, ["not_fulfilled", "partially_fulfilled"]))).orderBy(asc(order.createdAt)).limit(1)
  ]);
  const aov = (w) => w.currencyOrders ? Math.round(w.gross / w.currencyOrders) : 0;
  const pct = (a, b) => b === 0 ? null : Math.round((a - b) / b * 1e3) / 10;
  return {
    currencyCode,
    grossSales: { value: cur.gross, change: pct(cur.gross, prev.gross) },
    orders: { value: cur.orders, change: pct(cur.orders, prev.orders) },
    averageOrderValue: { value: aov(cur), change: pct(aov(cur), aov(prev)) },
    awaitingFulfillment: { value: (_a = awaiting == null ? void 0 : awaiting.value) != null ? _a : 0, oldestAt: (_b = oldest == null ? void 0 : oldest.createdAt) != null ? _b : null }
  };
}
async function getAdminOrder(db, id) {
  var _a;
  const [order$1] = await db.select().from(order).where(and(eq(order.id, id), isNull(order.deletedAt)));
  if (!order$1) throw notFound("Order");
  const [items, shippingMethods, payments, transactions, fulfillments, returns, exchanges, refunds, events, changes, [region$1], [channel]] = await Promise.all([
    db.select().from(orderItem).where(eq(orderItem.orderId, id)).orderBy(asc(orderItem.createdAt)),
    db.select().from(orderShippingMethod).where(eq(orderShippingMethod.orderId, id)),
    db.select().from(payment).where(eq(payment.orderId, id)).orderBy(asc(payment.createdAt)),
    db.select().from(orderTransaction).where(eq(orderTransaction.orderId, id)).orderBy(asc(orderTransaction.createdAt)),
    db.select({ f: fulfillment, locationName: stockLocation.name }).from(fulfillment).leftJoin(stockLocation, eq(stockLocation.id, fulfillment.locationId)).where(eq(fulfillment.orderId, id)).orderBy(asc(fulfillment.createdAt)),
    db.select().from(orderReturn).where(eq(orderReturn.orderId, id)).orderBy(asc(orderReturn.createdAt)),
    db.select().from(exchange).where(eq(exchange.orderId, id)).orderBy(asc(exchange.createdAt)),
    db.select().from(refund).where(eq(refund.orderId, id)).orderBy(asc(refund.createdAt)),
    db.select().from(orderEvent).where(eq(orderEvent.orderId, id)).orderBy(desc(orderEvent.createdAt)),
    db.select().from(orderChange).where(eq(orderChange.orderId, id)).orderBy(desc(orderChange.createdAt)),
    db.select({ id: region.id, name: region.name, currencyCode: region.currencyCode }).from(region).where(eq(region.id, order$1.regionId)),
    db.select({ id: salesChannel.id, name: salesChannel.name }).from(salesChannel).where(eq(salesChannel.id, order$1.salesChannelId))
  ]);
  const fulfillmentIds = fulfillments.map((f) => f.f.id);
  const returnIds = returns.map((r) => r.id);
  const exchangeIds = exchanges.map((x) => x.id);
  const [fItems, tracking, rItems, xItems, reservations, reasons] = await Promise.all([
    fulfillmentIds.length ? db.select().from(fulfillmentItem).where(inArray(fulfillmentItem.fulfillmentId, fulfillmentIds)) : Promise.resolve([]),
    fulfillmentIds.length ? db.select().from(fulfillmentTracking).where(inArray(fulfillmentTracking.fulfillmentId, fulfillmentIds)) : Promise.resolve([]),
    returnIds.length ? db.select().from(returnItem).where(inArray(returnItem.returnId, returnIds)) : Promise.resolve([]),
    exchangeIds.length ? db.select().from(exchangeItem).where(inArray(exchangeItem.exchangeId, exchangeIds)) : Promise.resolve([]),
    db.select({ orderItemId: reservation.orderItemId, quantity: reservation.quantity, locationId: reservation.locationId }).from(reservation).where(eq(reservation.orderId, id)),
    db.select().from(returnReason).where(isNull(returnReason.deletedAt))
  ]);
  let customer$1 = null;
  if (order$1.customerId) {
    const [c] = await db.select().from(customer).where(eq(customer.id, order$1.customerId));
    if (c) {
      const [[orderCount], groups] = await Promise.all([
        db.select({ value: count() }).from(order).where(and(eq(order.customerId, c.id), isNull(order.deletedAt), eq(order.isDraft, false))),
        db.select({ id: customerGroup.id, name: customerGroup.name }).from(customerGroupMember).innerJoin(customerGroup, eq(customerGroup.id, customerGroupMember.groupId)).where(eq(customerGroupMember.customerId, c.id))
      ]);
      customer$1 = { id: c.id, email: c.email, firstName: c.firstName, lastName: c.lastName, phone: c.phone, hasAccount: c.hasAccount, orderCount: (_a = orderCount == null ? void 0 : orderCount.value) != null ? _a : 0, groups };
    }
  }
  const captured = payments.reduce((a, p) => a + p.capturedAmount, 0);
  const refunded = payments.reduce((a, p) => a + p.refundedAmount, 0);
  const authorized = payments.filter((p) => !p.canceledAt).reduce((a, p) => a + p.amount, 0);
  return {
    ...order$1,
    region: region$1 != null ? region$1 : null,
    salesChannel: channel != null ? channel : null,
    customer: customer$1,
    items: items.map((i) => ({
      ...i,
      reservedQuantity: reservations.filter((r) => r.orderItemId === i.id).reduce((a, r) => a + r.quantity, 0),
      fulfillableQuantity: Math.max(0, i.quantity - i.fulfilledQuantity),
      returnableQuantity: Math.max(0, i.fulfilledQuantity - i.returnedQuantity - rItems.filter((r) => {
        var _a2;
        return r.orderItemId === i.id && ((_a2 = returns.find((x) => x.id === r.returnId)) == null ? void 0 : _a2.status) === "requested";
      }).reduce((a, r) => a + r.quantity, 0))
    })),
    shippingMethods,
    payments: payments.map((p) => ({ id: p.id, providerId: p.providerId, amount: p.amount, currencyCode: p.currencyCode, capturedAmount: p.capturedAmount, refundedAmount: p.refundedAmount, providerReference: p.providerReference, capturedAt: p.capturedAt, canceledAt: p.canceledAt, createdAt: p.createdAt })),
    paymentSummary: { authorized, captured, refunded, capturable: Math.max(0, authorized - captured), refundable: Math.max(0, captured - refunded) },
    transactions,
    fulfillments: fulfillments.map(({ f, locationName }) => ({ ...f, locationName, items: fItems.filter((i) => i.fulfillmentId === f.id), tracking: tracking.filter((x) => x.fulfillmentId === f.id) })),
    returns: returns.map((r) => ({ ...r, items: rItems.filter((i) => i.returnId === r.id).map((i) => {
      var _a2, _b;
      return { ...i, reason: (_b = (_a2 = reasons.find((x) => x.id === i.reasonId)) == null ? void 0 : _a2.label) != null ? _b : null };
    }) })),
    exchanges: exchanges.map((x) => ({ ...x, items: xItems.filter((i) => i.exchangeId === x.id) })),
    refunds,
    events,
    changes
  };
}

export { getAdminOrder as g, listAdminOrders as l, orderStats as o };
//# sourceMappingURL=order-admin.mjs.map
