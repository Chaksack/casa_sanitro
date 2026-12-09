import { eq, inArray, and, isNull, sql, desc } from 'drizzle-orm';
import { l as loadCart, a as assertOpen, g as getCartView } from './cart.mjs';
import { e as badRequest, a$ as paymentSession, X as paymentCollection, r as region, a6 as cartShippingMethod, o as regionCountry, a0 as shippingOption, av as serviceZone, aw as serviceZoneCountry, au as stockLocation, a1 as shippingOptionPrice, Q as order, a as apiError, W as reservation, V as inventoryItem, U as productVariant, aP as regionPaymentProvider, x as customer, T as orderItem, a2 as orderShippingMethod, Y as payment, Z as orderTransaction, _ as orderEvent, p as promotion, i as campaign, a9 as cart } from '../nitro/nitro.mjs';
import { a as releaseAt, r as reserveAnywhere } from './inventory.mjs';

var __defProp$1 = Object.defineProperty;
var __defNormalProp$1 = (obj, key, value) => key in obj ? __defProp$1(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField$1 = (obj, key, value) => __defNormalProp$1(obj, typeof key !== "symbol" ? key + "" : key, value);
class WorkflowError extends Error {
  constructor(step, cause, compensationErrors) {
    super(`Workflow failed at "${step}"`);
    __publicField$1(this, "step", step);
    __publicField$1(this, "cause", cause);
    __publicField$1(this, "compensationErrors", compensationErrors);
  }
}
async function runWorkflow(steps, ctx) {
  const done = [];
  for (const step of steps) {
    try {
      await step.run(ctx);
      done.push(step);
    } catch (err) {
      const compensationErrors = [];
      for (const prev of done.reverse()) {
        if (!prev.compensate) continue;
        try {
          await prev.compensate(ctx);
        } catch (error) {
          compensationErrors.push({ step: prev.name, error });
        }
      }
      throw new WorkflowError(step.name, err, compensationErrors);
    }
  }
  return ctx;
}

var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
async function listShippingOptions(db, view) {
  var _a, _b;
  const profileIds = [...new Set(view.items.map((i) => i.shippingProfileId).filter((x) => Boolean(x)))];
  if (!profileIds.length) return [];
  const country = (_b = (_a = view.shippingAddress) == null ? void 0 : _a.countryCode) == null ? void 0 : _b.toLowerCase();
  const regionCountries = (await db.select({ iso2: regionCountry.iso2 }).from(regionCountry).where(eq(regionCountry.regionId, view.regionId))).map((c) => c.iso2);
  const countries = country ? [country] : regionCountries;
  if (!countries.length) return [];
  const rows = await db.selectDistinct({
    id: shippingOption.id,
    name: shippingOption.name,
    description: shippingOption.description,
    shippingProfileId: shippingOption.shippingProfileId,
    rules: shippingOption.rules,
    locationId: serviceZone.locationId,
    createdAt: shippingOption.createdAt
  }).from(shippingOption).innerJoin(serviceZone, eq(serviceZone.id, shippingOption.serviceZoneId)).innerJoin(serviceZoneCountry, eq(serviceZoneCountry.serviceZoneId, serviceZone.id)).innerJoin(stockLocation, and(eq(stockLocation.id, serviceZone.locationId), isNull(stockLocation.deletedAt))).where(
    and(
      isNull(shippingOption.deletedAt),
      eq(shippingOption.isReturn, false),
      eq(shippingOption.adminOnly, false),
      inArray(shippingOption.shippingProfileId, profileIds),
      inArray(serviceZoneCountry.countryCode, countries)
    )
  ).orderBy(shippingOption.createdAt);
  if (!rows.length) return [];
  const prices = await db.select().from(shippingOptionPrice).where(and(inArray(shippingOptionPrice.shippingOptionId, rows.map((r) => r.id)), eq(shippingOptionPrice.currencyCode, view.currencyCode)));
  const subtotal = view.totals.itemSubtotal;
  return rows.flatMap((r) => {
    const price = prices.filter((p) => p.shippingOptionId === r.id).sort((a, b) => Number(b.regionId === view.regionId) - Number(a.regionId === view.regionId)).find((p) => !p.regionId || p.regionId === view.regionId);
    if (!price) return [];
    const rulesOk = r.rules.every((rule) => {
      if (rule.attribute !== "subtotal") return true;
      const v = Number(rule.value);
      return rule.operator === "gte" ? subtotal >= v : rule.operator === "lte" ? subtotal <= v : subtotal === v;
    });
    if (!rulesOk) return [];
    return [{ id: r.id, name: r.name, description: r.description, amount: price.amount, currencyCode: view.currencyCode, shippingProfileId: r.shippingProfileId, locationId: r.locationId }];
  });
}
async function setShippingMethod(db, cart, optionId) {
  var _a;
  assertOpen(cart);
  const view = await getCartView(db, cart.id);
  const option = (await listShippingOptions(db, view)).find((o) => o.id === optionId);
  if (!option) throw badRequest("This shipping option is not available for your cart", [{ path: "optionId", message: "Unavailable" }]);
  const [region$1] = await db.select({ taxInclusive: region.taxInclusive }).from(region).where(eq(region.id, cart.regionId));
  const existing = await db.select().from(cartShippingMethod).where(eq(cartShippingMethod.cartId, cart.id));
  const replace = existing.filter((m) => {
    var _a2, _b, _c;
    return ((_b = (_a2 = m.data) == null ? void 0 : _a2.shippingProfileId) != null ? _b : null) === option.shippingProfileId || !((_c = m.data) == null ? void 0 : _c.shippingProfileId);
  }).map((m) => m.id);
  if (replace.length) await db.delete(cartShippingMethod).where(inArray(cartShippingMethod.id, replace));
  await db.insert(cartShippingMethod).values({
    cartId: cart.id,
    shippingOptionId: option.id,
    name: option.name,
    amount: option.amount,
    isTaxInclusive: (_a = region$1 == null ? void 0 : region$1.taxInclusive) != null ? _a : false,
    data: { shippingProfileId: option.shippingProfileId, locationId: option.locationId }
  });
}
async function enabledProviders(db, regionId) {
  const rows = await db.select({ id: regionPaymentProvider.providerId }).from(regionPaymentProvider).where(eq(regionPaymentProvider.regionId, regionId));
  return rows.map((r) => r.id);
}
async function activeSession(db, cartId) {
  const [row] = await db.select({ session: paymentSession, collection: paymentCollection }).from(paymentSession).innerJoin(paymentCollection, eq(paymentCollection.id, paymentSession.paymentCollectionId)).where(and(eq(paymentCollection.cartId, cartId), isNull(paymentCollection.orderId), sql`${paymentSession.status} <> 'canceled'`)).orderBy(desc(paymentSession.createdAt)).limit(1);
  return row != null ? row : null;
}
async function createPaymentSession(deps, cartId, providerId) {
  const { db } = deps;
  const cart = await loadCart(db, cartId);
  assertOpen(cart);
  if (!(await enabledProviders(db, cart.regionId)).includes(providerId)) throw badRequest("This payment method is not available in your region");
  const view = await getCartView(db, cartId);
  if (!view.items.length) throw badRequest("Your cart is empty");
  if (!view.email) throw badRequest("Add your email before paying", [{ path: "email", message: "Required" }]);
  const provider = await deps.provider(providerId);
  const prev = await activeSession(db, cartId);
  if (prev) {
    await provider.cancel(prev.session.data).catch(() => void 0);
    await db.update(paymentSession).set({ status: "canceled" }).where(eq(paymentSession.id, prev.session.id));
  }
  const [collection] = prev ? await db.update(paymentCollection).set({ amount: view.totals.total, currencyCode: view.currencyCode, status: "not_paid" }).where(eq(paymentCollection.id, prev.collection.id)).returning() : await db.insert(paymentCollection).values({ cartId, amount: view.totals.total, currencyCode: view.currencyCode }).returning();
  const [session] = await db.insert(paymentSession).values({ paymentCollectionId: collection.id, providerId, amount: view.totals.total, currencyCode: view.currencyCode }).returning();
  const result = await provider.initiate({ amount: view.totals.total, currencyCode: view.currencyCode, email: view.email, reference: session.id, metadata: { cart_id: cartId } });
  const [updated] = await db.update(paymentSession).set({ status: result.status, data: result.data }).where(eq(paymentSession.id, session.id)).returning();
  await db.update(paymentCollection).set({ status: "awaiting" }).where(eq(paymentCollection.id, collection.id));
  return publicSession(updated);
}
function publicSession(s) {
  const d = s.data;
  return { id: s.id, providerId: s.providerId, amount: s.amount, currencyCode: s.currencyCode, status: s.status, data: { accessCode: d.accessCode, reference: d.reference, clientSecret: d.clientSecret } };
}
class PaymentRequiredError extends Error {
  constructor(status, session) {
    super("Payment not completed");
    __publicField(this, "status", status);
    __publicField(this, "session", session);
  }
}
function validate(view, cart) {
  assertOpen(cart);
  const issues = [];
  if (!view.items.length) issues.push({ path: "items", message: "Your cart is empty" });
  if (!view.email) issues.push({ path: "email", message: "Add your email" });
  const needsShipping = view.items.some((i) => i.requiresShipping);
  const a = view.shippingAddress;
  if (needsShipping && (!(a == null ? void 0 : a.address1) || !a.city || !a.countryCode || !a.firstName)) issues.push({ path: "shippingAddress", message: "Add a shipping address" });
  const profiles = new Set(view.items.map((i) => i.shippingProfileId).filter(Boolean));
  const covered = new Set(view.shippingMethods.map((m) => m.shippingProfileId).filter(Boolean));
  for (const p of profiles) if (!covered.has(p)) issues.push({ path: "shippingMethods", message: "Choose a delivery method" });
  if (issues.length) throw apiError(400, "cart_incomplete", issues[0].message, issues);
}
function orderPaymentStatus(providerId, status) {
  if (providerId === "manual") return "awaiting";
  return status === "captured" ? "captured" : "authorized";
}
async function completeCart(deps, cartId) {
  const { db } = deps;
  const cart = await loadCart(db, cartId);
  const [existing] = await db.select({ id: order.id, displayId: order.displayId }).from(order).where(eq(order.cartId, cartId));
  if (existing) return { orderId: existing.id, displayId: existing.displayId, created: false };
  const view = await getCartView(db, cartId);
  validate(view, cart);
  const active = await activeSession(db, cartId);
  if (!active) throw apiError(400, "payment_required", "Choose a payment method");
  if (active.session.amount !== view.totals.total || active.session.currencyCode !== view.currencyCode) {
    throw apiError(409, "payment_session_stale", "Your cart changed. Please confirm payment again.");
  }
  const ctx = { cart, view, session: active.session, collectionId: active.collection.id, provider: await deps.provider(active.session.providerId), reservations: [] };
  try {
    await runWorkflow(
      [
        {
          name: "reserve-inventory",
          run: async (c) => {
            var _a, _b, _c;
            const methods = await db.select({ data: cartShippingMethod.data }).from(cartShippingMethod).where(eq(cartShippingMethod.cartId, c.cart.id));
            const preferredLocation = (_c = (_b = (_a = methods.find((m) => {
              var _a2;
              return (_a2 = m.data) == null ? void 0 : _a2.locationId;
            })) == null ? void 0 : _a.data) == null ? void 0 : _b.locationId) != null ? _c : null;
            const variants = await db.select({ id: productVariant.id, manageInventory: productVariant.manageInventory, allowBackorder: productVariant.allowBackorder, itemId: inventoryItem.id }).from(productVariant).leftJoin(inventoryItem, eq(inventoryItem.variantId, productVariant.id)).where(inArray(productVariant.id, c.view.items.map((i) => i.variantId)));
            for (const line of c.view.items) {
              const v = variants.find((x) => x.id === line.variantId);
              if (!(v == null ? void 0 : v.manageInventory) || !v.itemId) continue;
              const locationId = await reserveAnywhere(db, v.itemId, line.quantity, preferredLocation, v.allowBackorder);
              if (!locationId) throw apiError(409, "insufficient_inventory", `${line.title} (${line.variantTitle}) just sold out`, { lineItemId: line.id });
              const [r] = await db.insert(reservation).values({ inventoryItemId: v.itemId, locationId, quantity: line.quantity, cartId: c.cart.id, lineItemId: line.id, expiresAt: new Date(Date.now() + 15 * 6e4), description: "Checkout" }).returning({ id: reservation.id });
              c.reservations.push({ id: r.id, inventoryItemId: v.itemId, locationId, quantity: line.quantity, lineItemId: line.id });
            }
          },
          compensate: async (c) => {
            for (const r of c.reservations) {
              await releaseAt(db, r.inventoryItemId, r.locationId, r.quantity);
              await db.delete(reservation).where(eq(reservation.id, r.id));
            }
          }
        },
        {
          name: "authorize-payment",
          run: async (c) => {
            const result = await c.provider.authorize(c.session.data);
            if (result.status !== "authorized" && result.status !== "captured") {
              await db.update(paymentSession).set({ status: result.status }).where(eq(paymentSession.id, c.session.id));
              throw new PaymentRequiredError(result.status, publicSession({ ...c.session, status: result.status }));
            }
            c.payment = result;
          },
          compensate: async (c) => {
            if (!c.payment) return;
            if (c.payment.status === "captured" && c.session.providerId !== "manual") await c.provider.refund({ ...c.session.data, ...c.payment.data }, c.session.amount);
            else await c.provider.cancel({ ...c.session.data, ...c.payment.data });
          }
        },
        {
          name: "create-order",
          run: async (c) => {
            const created = await deps.withTx((tx) => createOrderFromCart(tx, c));
            c.orderId = created.id;
            c.displayId = created.displayId;
          }
        }
      ],
      ctx
    );
  } catch (err) {
    if (err instanceof WorkflowError) {
      for (const ce of err.compensationErrors) console.error(`[checkout] compensation "${ce.step}" failed for cart ${cartId}`, ce.error instanceof Error ? ce.error.message : ce.error);
      const [raced] = await db.select({ id: order.id, displayId: order.displayId }).from(order).where(eq(order.cartId, cartId));
      if (raced) return { orderId: raced.id, displayId: raced.displayId, created: false };
      throw err.cause;
    }
    throw err;
  }
  await deps.emit("order.placed", { id: ctx.orderId, displayId: ctx.displayId, email: view.email, total: view.totals.total, currencyCode: view.currencyCode });
  return { orderId: ctx.orderId, displayId: ctx.displayId, created: true };
}
async function createOrderFromCart(tx, c) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
  const { view, cart: cart$1, session } = c;
  const payment$1 = c.payment;
  const paymentStatus = orderPaymentStatus(session.providerId, payment$1.status);
  const captured = paymentStatus === "captured";
  let customerId = cart$1.customerId;
  if (!customerId) {
    const [guest] = await tx.select({ id: customer.id }).from(customer).where(and(eq(customer.email, view.email), isNull(customer.deletedAt))).orderBy(desc(customer.hasAccount)).limit(1);
    customerId = (_g = guest == null ? void 0 : guest.id) != null ? _g : (await tx.insert(customer).values({ email: view.email, firstName: (_b = (_a = view.shippingAddress) == null ? void 0 : _a.firstName) != null ? _b : null, lastName: (_d = (_c = view.shippingAddress) == null ? void 0 : _c.lastName) != null ? _d : null, phone: (_f = (_e = view.shippingAddress) == null ? void 0 : _e.phone) != null ? _f : null }).returning({ id: customer.id }))[0].id;
  }
  const [order$1] = await tx.insert(order).values({
    status: "pending",
    paymentStatus,
    fulfillmentStatus: "not_fulfilled",
    regionId: cart$1.regionId,
    salesChannelId: cart$1.salesChannelId,
    customerId,
    email: view.email,
    currencyCode: view.currencyCode,
    cartId: cart$1.id,
    shippingAddress: view.shippingAddress,
    billingAddress: (_h = view.billingAddress) != null ? _h : view.shippingAddress,
    isTaxInclusive: view.region.taxInclusive,
    itemSubtotal: view.totals.itemSubtotal,
    subtotal: view.totals.subtotal,
    discountTotal: view.totals.discountTotal,
    shippingTotal: view.totals.shippingTotal,
    taxTotal: view.totals.taxTotal,
    total: view.totals.total,
    paidTotal: captured ? view.totals.total : 0,
    promoCodes: view.promotions.map((p) => p.code)
  }).returning({ id: order.id, displayId: order.displayId });
  const orderId = order$1.id;
  const items = await tx.insert(orderItem).values(
    view.items.map((i) => ({
      orderId,
      variantId: i.variantId,
      productId: i.productId,
      title: i.title,
      subtitle: i.subtitle,
      variantTitle: i.variantTitle,
      sku: i.sku,
      thumbnail: i.thumbnail,
      quantity: i.quantity,
      unitPrice: i.unitPrice,
      subtotal: i.subtotal,
      discountTotal: i.discountTotal,
      taxTotal: i.taxTotal,
      total: i.total,
      taxRateBps: i.taxRateBps,
      isTaxInclusive: i.isTaxInclusive,
      requiresShipping: i.requiresShipping,
      isGiftcard: i.isGiftcard,
      metadata: { lineItemId: i.id }
    }))
  ).returning({ id: orderItem.id, metadata: orderItem.metadata });
  const itemIdForLine = new Map(items.map((i) => [String(i.metadata.lineItemId), i.id]));
  if (view.shippingMethods.length) {
    await tx.insert(orderShippingMethod).values(view.shippingMethods.map((m) => ({ orderId, shippingOptionId: m.shippingOptionId, name: m.name, amount: m.amount, discountTotal: m.discountTotal, taxTotal: m.taxTotal })));
  }
  for (const r of c.reservations) {
    await tx.update(reservation).set({ orderId, orderItemId: (_i = itemIdForLine.get(r.lineItemId)) != null ? _i : null, expiresAt: null, description: `Order #${order$1.displayId}` }).where(eq(reservation.id, r.id));
  }
  await tx.update(paymentSession).set({ status: payment$1.status, data: { ...session.data, ...payment$1.data }, authorizedAt: /* @__PURE__ */ new Date() }).where(eq(paymentSession.id, session.id));
  await tx.update(paymentCollection).set({ orderId, status: paymentStatus === "awaiting" ? "awaiting" : captured ? "completed" : "authorized", authorizedAmount: paymentStatus === "awaiting" ? 0 : session.amount, capturedAmount: captured ? session.amount : 0 }).where(eq(paymentCollection.id, c.collectionId));
  const [pay] = await tx.insert(payment).values({
    paymentCollectionId: c.collectionId,
    paymentSessionId: session.id,
    orderId,
    providerId: session.providerId,
    amount: session.amount,
    currencyCode: session.currencyCode,
    capturedAmount: captured ? session.amount : 0,
    providerReference: (_j = payment$1.reference) != null ? _j : null,
    data: { ...session.data, ...payment$1.data },
    capturedAt: captured ? /* @__PURE__ */ new Date() : null
  }).returning({ id: payment.id });
  const transactions = [];
  const events = [{ orderId, type: "order.placed", message: "Order placed", tone: "neutral", actorType: cart$1.customerId ? "customer" : "system", actorId: customerId }];
  if (paymentStatus !== "awaiting") {
    transactions.push({ orderId, paymentId: pay.id, kind: "authorization", amount: session.amount, currencyCode: session.currencyCode, providerId: session.providerId, reference: (_k = payment$1.reference) != null ? _k : null });
    events.push({ orderId, type: "payment.authorized", message: `Payment authorized via ${session.providerId}`, tone: "warn" });
  } else {
    events.push({ orderId, type: "payment.awaiting", message: "Cash on delivery: collect payment on delivery", tone: "warn" });
  }
  if (captured) {
    transactions.push({ orderId, paymentId: pay.id, kind: "capture", amount: session.amount, currencyCode: session.currencyCode, providerId: session.providerId, reference: (_l = payment$1.reference) != null ? _l : null });
    events.push({ orderId, type: "payment.captured", message: "Payment captured", tone: "ok" });
  }
  if (view.promotions.length) events.push({ orderId, type: "promotion.applied", message: `Discount ${view.promotions.map((p) => p.code).join(", ")} applied`, tone: "neutral" });
  if (transactions.length) await tx.insert(orderTransaction).values(transactions);
  await tx.insert(orderEvent).values(events);
  for (const applied of view._promotionResult.applied) {
    const [promo] = await tx.update(promotion).set({ usageCount: sql`${promotion.usageCount} + 1` }).where(eq(promotion.id, applied.promotionId)).returning({ campaignId: promotion.campaignId });
    if (promo == null ? void 0 : promo.campaignId) {
      await tx.update(campaign).set({ budgetUsed: sql`${campaign.budgetUsed} + case when ${campaign.budgetType} = 'spend' then ${applied.amount} when ${campaign.budgetType} = 'usage' then 1 else 0 end` }).where(eq(campaign.id, promo.campaignId));
    }
  }
  await tx.update(cart).set({ completedAt: /* @__PURE__ */ new Date(), customerId }).where(eq(cart.id, cart$1.id));
  return { id: orderId, displayId: order$1.displayId };
}

export { PaymentRequiredError as P, createPaymentSession as a, completeCart as c, listShippingOptions as l, setShippingMethod as s };
//# sourceMappingURL=checkout2.mjs.map
