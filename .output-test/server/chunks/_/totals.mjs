import { eq, and, isNull, inArray } from 'drizzle-orm';
import { ac as priceList, ad as price, ae as priceSet, v as priceListCustomerGroup, af as sumMinor, ag as assertMinor, ah as inclusiveTax, a4 as applyBps } from '../nitro/nitro.mjs';

function quantityMatches(c, qty) {
  return (c.minQuantity === null || qty >= c.minQuantity) && (c.maxQuantity === null || qty <= c.maxQuantity);
}
function bySpecificity(a, b) {
  var _a, _b;
  return Number(b.regionId !== null) - Number(a.regionId !== null) || ((_a = b.minQuantity) != null ? _a : 0) - ((_b = a.minQuantity) != null ? _b : 0);
}
function pickPrice(candidates, ctx) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const qty = (_a = ctx.quantity) != null ? _a : 1;
  const now = (_b = ctx.now) != null ? _b : /* @__PURE__ */ new Date();
  const groups = (_c = ctx.customerGroupIds) != null ? _c : [];
  const applies = (c) => c.currencyCode === ctx.currencyCode && (c.regionId === null || c.regionId === ctx.regionId) && quantityMatches(c, qty);
  const base = candidates.filter((c) => !c.priceList && applies(c)).sort(bySpecificity)[0];
  const listPrices = candidates.filter((c) => {
    const pl = c.priceList;
    if (!pl || !applies(c) || pl.status !== "active") return false;
    if (pl.startsAt && pl.startsAt > now) return false;
    if (pl.endsAt && pl.endsAt < now) return false;
    return pl.customerGroupIds.length === 0 || pl.customerGroupIds.some((g) => groups.includes(g));
  }).sort(bySpecificity);
  const override = listPrices.filter((c) => c.priceList.type === "override").sort((a, b) => a.amount - b.amount)[0];
  const sale = listPrices.filter((c) => c.priceList.type === "sale").sort((a, b) => a.amount - b.amount)[0];
  const start = override != null ? override : base;
  if (!start) return sale ? { amount: sale.amount, originalAmount: sale.amount, currencyCode: ctx.currencyCode, priceListId: sale.priceList.id, priceListType: "sale" } : null;
  const winner = sale && sale.amount < start.amount ? sale : start;
  return {
    amount: winner.amount,
    originalAmount: (_d = base == null ? void 0 : base.amount) != null ? _d : start.amount,
    currencyCode: ctx.currencyCode,
    priceListId: (_f = (_e = winner.priceList) == null ? void 0 : _e.id) != null ? _f : null,
    priceListType: (_h = (_g = winner.priceList) == null ? void 0 : _g.type) != null ? _h : null
  };
}
async function calculatePrices(db, variantIds, ctx) {
  var _a, _b;
  const out = /* @__PURE__ */ new Map();
  if (!variantIds.length) return out;
  const rows = await db.select({
    variantId: priceSet.variantId,
    amount: price.amount,
    currencyCode: price.currencyCode,
    regionId: price.regionId,
    minQuantity: price.minQuantity,
    maxQuantity: price.maxQuantity,
    priceListId: price.priceListId,
    plId: priceList.id,
    plType: priceList.type,
    plStatus: priceList.status,
    plStartsAt: priceList.startsAt,
    plEndsAt: priceList.endsAt
  }).from(price).innerJoin(priceSet, eq(priceSet.id, price.priceSetId)).leftJoin(priceList, and(eq(priceList.id, price.priceListId), isNull(priceList.deletedAt))).where(and(inArray(priceSet.variantId, variantIds), eq(price.currencyCode, ctx.currencyCode), isNull(price.deletedAt)));
  const listIds = [...new Set(rows.map((r) => r.plId).filter((x) => Boolean(x)))];
  const groupRows = listIds.length ? await db.select().from(priceListCustomerGroup).where(inArray(priceListCustomerGroup.priceListId, listIds)) : [];
  const byVariant = /* @__PURE__ */ new Map();
  for (const r of rows) {
    if (r.priceListId && !r.plId) continue;
    const candidate = {
      amount: r.amount,
      currencyCode: r.currencyCode,
      regionId: r.regionId,
      minQuantity: r.minQuantity,
      maxQuantity: r.maxQuantity,
      priceList: r.plId ? { id: r.plId, type: r.plType, status: r.plStatus, startsAt: r.plStartsAt, endsAt: r.plEndsAt, customerGroupIds: groupRows.filter((g) => g.priceListId === r.plId).map((g) => g.customerGroupId) } : null
    };
    const list = (_a = byVariant.get(r.variantId)) != null ? _a : [];
    list.push(candidate);
    byVariant.set(r.variantId, list);
  }
  for (const id of variantIds) {
    const price = pickPrice((_b = byVariant.get(id)) != null ? _b : [], ctx);
    if (price) out.set(id, price);
  }
  return out;
}

function line(id, gross, rateBps, inclusive, rawDiscount = 0) {
  assertMinor(gross, `${id} amount`);
  assertMinor(rawDiscount, `${id} discount`);
  if (gross < 0) throw new RangeError(`${id}: amount must not be negative`);
  if (rawDiscount < 0) throw new RangeError(`${id}: discount must not be negative`);
  if (rateBps < 0 || !Number.isInteger(rateBps)) throw new RangeError(`${id}: invalid tax rate`);
  const discountTotal = Math.min(rawDiscount, gross);
  const taxable = gross - discountTotal;
  if (inclusive) {
    return { id, subtotal: gross, discountTotal, taxTotal: inclusiveTax(taxable, rateBps), total: taxable };
  }
  const taxTotal = applyBps(taxable, rateBps);
  return { id, subtotal: gross, discountTotal, taxTotal, total: taxable + taxTotal };
}
function computeTotals(input) {
  var _a, _b;
  const items = input.items.map((i) => {
    if (!Number.isInteger(i.quantity) || i.quantity < 0) throw new RangeError(`${i.id}: invalid quantity`);
    return line(i.id, i.unitPrice * i.quantity, i.taxRateBps, i.isTaxInclusive, i.discount);
  });
  const shippingMethods = ((_a = input.shippingMethods) != null ? _a : []).map(
    (s) => line(s.id, s.amount, s.taxRateBps, s.isTaxInclusive, s.discount)
  );
  const itemSubtotal = sumMinor(items.map((l) => l.subtotal));
  const shippingSubtotal = sumMinor(shippingMethods.map((l) => l.subtotal));
  const itemDiscountTotal = sumMinor(items.map((l) => l.discountTotal));
  const shippingDiscountTotal = sumMinor(shippingMethods.map((l) => l.discountTotal));
  const itemTaxTotal = sumMinor(items.map((l) => l.taxTotal));
  const shippingTaxTotal = sumMinor(shippingMethods.map((l) => l.taxTotal));
  const itemTotal = sumMinor(items.map((l) => l.total));
  const shippingTotal = sumMinor(shippingMethods.map((l) => l.total));
  const total = itemTotal + shippingTotal;
  const giftCardBalance = (_b = input.giftCardBalance) != null ? _b : 0;
  assertMinor(giftCardBalance, "giftCardBalance");
  const giftCardTotal = Math.max(0, Math.min(giftCardBalance, total));
  return {
    items,
    shippingMethods,
    itemSubtotal,
    shippingSubtotal,
    subtotal: itemSubtotal + shippingSubtotal,
    itemDiscountTotal,
    shippingDiscountTotal,
    discountTotal: itemDiscountTotal + shippingDiscountTotal,
    itemTaxTotal,
    shippingTaxTotal,
    taxTotal: itemTaxTotal + shippingTaxTotal,
    itemTotal,
    shippingTotal,
    total,
    giftCardTotal,
    amountDue: total - giftCardTotal
  };
}

export { computeTotals as a, calculatePrices as c };
//# sourceMappingURL=totals.mjs.map
