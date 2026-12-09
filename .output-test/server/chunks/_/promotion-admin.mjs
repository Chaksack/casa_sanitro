import { and, eq, isNull, asc, inArray, desc, sql, ilike, count, ne } from 'drizzle-orm';
import { ac as priceList, n as notFound, m as product, U as productVariant, ad as price, ae as priceSet, v as priceListCustomerGroup, t as customerGroup, p as promotion, aa as promotionRule, Q as order, i as campaign, c as conflict } from '../nitro/nitro.mjs';

async function listPromotions(db, q) {
  var _a;
  const f = [isNull(promotion.deletedAt)];
  if (q.q) f.push(ilike(promotion.code, `%${q.q}%`));
  if (q.status) f.push(eq(promotion.status, q.status));
  const where = and(...f);
  const [rows, [total]] = await Promise.all([
    db.select({ p: promotion, campaignName: campaign.name }).from(promotion).leftJoin(campaign, eq(campaign.id, promotion.campaignId)).where(where).orderBy(desc(promotion.createdAt)).limit(q.limit).offset(q.offset),
    db.select({ value: count() }).from(promotion).where(where)
  ]);
  return { data: rows.map(({ p, campaignName }) => ({ ...p, campaignName })), count: (_a = total == null ? void 0 : total.value) != null ? _a : 0 };
}
async function getPromotion(db, id) {
  const [p] = await db.select().from(promotion).where(and(eq(promotion.id, id), isNull(promotion.deletedAt)));
  if (!p) throw notFound("Promotion");
  const rules = await db.select().from(promotionRule).where(and(eq(promotionRule.promotionId, id), isNull(promotionRule.deletedAt))).orderBy(asc(promotionRule.createdAt));
  const [usage] = await db.select({ orders: sql`count(*)::int`, discount: sql`coalesce(sum(${order.discountTotal}), 0)::int` }).from(order).where(sql`${order.promoCodes} @> ${JSON.stringify([p.code])}::jsonb`);
  return { ...p, rules: rules.map(({ ruleType, attribute, operator, values }) => ({ ruleType, attribute, operator, values })), usage: usage != null ? usage : { orders: 0, discount: 0 } };
}
async function savePromotion(tx, input, id) {
  const [clash] = await tx.select({ id: promotion.id }).from(promotion).where(and(eq(sql`upper(${promotion.code})`, input.code), isNull(promotion.deletedAt), id ? ne(promotion.id, id) : void 0));
  if (clash) throw conflict(`The code ${input.code} is already in use`, [{ path: "code", message: "Code is taken" }]);
  const { rules, ...fields } = input;
  const values = { ...fields, campaignId: fields.campaignId || null, currencyCode: fields.applicationType === "fixed" ? fields.currencyCode : null };
  let pid = id;
  if (pid) {
    const [row] = await tx.update(promotion).set(values).where(and(eq(promotion.id, pid), isNull(promotion.deletedAt))).returning({ id: promotion.id });
    if (!row) throw notFound("Promotion");
  } else {
    pid = (await tx.insert(promotion).values(values).returning({ id: promotion.id }))[0].id;
  }
  await tx.delete(promotionRule).where(eq(promotionRule.promotionId, pid));
  if (rules.length) await tx.insert(promotionRule).values(rules.map((r) => ({ ...r, promotionId: pid })));
  return pid;
}
async function deletePromotion(db, id) {
  const [row] = await db.update(promotion).set({ deletedAt: /* @__PURE__ */ new Date(), status: "inactive", code: sql`${promotion.code} || '-DELETED-' || ${promotion.id}` }).where(and(eq(promotion.id, id), isNull(promotion.deletedAt))).returning({ id: promotion.id });
  if (!row) throw notFound("Promotion");
}
async function listPriceLists(db) {
  const rows = await db.select().from(priceList).where(isNull(priceList.deletedAt)).orderBy(desc(priceList.createdAt));
  const ids = rows.map((r) => r.id);
  const [counts, groups] = ids.length ? await Promise.all([
    db.select({ id: price.priceListId, n: sql`count(distinct ${price.priceSetId})::int` }).from(price).where(and(inArray(price.priceListId, ids), isNull(price.deletedAt))).groupBy(price.priceListId),
    db.select({ listId: priceListCustomerGroup.priceListId, id: customerGroup.id, name: customerGroup.name }).from(priceListCustomerGroup).innerJoin(customerGroup, eq(customerGroup.id, priceListCustomerGroup.customerGroupId)).where(inArray(priceListCustomerGroup.priceListId, ids))
  ]) : [[], []];
  const now = /* @__PURE__ */ new Date();
  return rows.map((r) => {
    var _a, _b;
    return {
      ...r,
      variantCount: (_b = (_a = counts.find((c) => c.id === r.id)) == null ? void 0 : _a.n) != null ? _b : 0,
      customerGroups: groups.filter((g) => g.listId === r.id).map(({ id, name }) => ({ id, name })),
      effectiveStatus: r.status !== "active" ? "draft" : r.startsAt && r.startsAt > now ? "scheduled" : r.endsAt && r.endsAt < now ? "expired" : "active"
    };
  });
}
async function getPriceList(db, id) {
  const [list] = await db.select().from(priceList).where(and(eq(priceList.id, id), isNull(priceList.deletedAt)));
  if (!list) throw notFound("Price list");
  const [prices, groups] = await Promise.all([
    db.select({ id: price.id, amount: price.amount, currencyCode: price.currencyCode, regionId: price.regionId, variantId: productVariant.id, variantTitle: productVariant.title, sku: productVariant.sku, productTitle: product.title, productId: product.id }).from(price).innerJoin(priceSet, eq(priceSet.id, price.priceSetId)).innerJoin(productVariant, eq(productVariant.id, priceSet.variantId)).innerJoin(product, eq(product.id, productVariant.productId)).where(and(eq(price.priceListId, id), isNull(price.deletedAt))).orderBy(asc(product.title), asc(productVariant.rank)),
    db.select({ id: priceListCustomerGroup.customerGroupId }).from(priceListCustomerGroup).where(eq(priceListCustomerGroup.priceListId, id))
  ]);
  const variantIds = [...new Set(prices.map((p) => p.variantId))];
  const base = variantIds.length ? await db.select({ variantId: priceSet.variantId, amount: price.amount, currencyCode: price.currencyCode }).from(price).innerJoin(priceSet, eq(priceSet.id, price.priceSetId)).where(and(inArray(priceSet.variantId, variantIds), isNull(price.priceListId), isNull(price.regionId), isNull(price.deletedAt))) : [];
  return { ...list, customerGroupIds: groups.map((g) => g.id), prices: prices.map((p) => {
    var _a, _b;
    return { ...p, baseAmount: (_b = (_a = base.find((b) => b.variantId === p.variantId && b.currencyCode === p.currencyCode)) == null ? void 0 : _a.amount) != null ? _b : null };
  }) };
}
async function setPriceListPrices(tx, listId, prices, replaceVariants) {
  const variantIds = [...new Set(prices.map((p) => p.variantId))];
  for (const variantId of variantIds) {
    const [set] = await tx.insert(priceSet).values({ variantId }).onConflictDoUpdate({ target: priceSet.variantId, set: { updatedAt: /* @__PURE__ */ new Date() } }).returning({ id: priceSet.id });
    const mine = prices.filter((p) => p.variantId === variantId);
    if (replaceVariants) await tx.delete(price).where(and(eq(price.priceSetId, set.id), eq(price.priceListId, listId)));
    else for (const p of mine) await tx.delete(price).where(and(eq(price.priceSetId, set.id), eq(price.priceListId, listId), eq(price.currencyCode, p.currencyCode)));
    if (mine.length) await tx.insert(price).values(mine.map((p) => ({ priceSetId: set.id, priceListId: listId, amount: p.amount, currencyCode: p.currencyCode, regionId: p.regionId || null })));
  }
}

export { getPromotion as a, savePromotion as b, listPromotions as c, deletePromotion as d, getPriceList as g, listPriceLists as l, setPriceListPrices as s };
//# sourceMappingURL=promotion-admin.mjs.map
