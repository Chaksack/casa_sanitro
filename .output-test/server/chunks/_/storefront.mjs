import { and, eq, asc, isNull, inArray, sql, or, exists, desc, ilike, gte, lte } from 'drizzle-orm';
import { c as calculatePrices } from './totals.mjs';
import { m as product, n as notFound, am as productOption, U as productVariant, ar as productImage, l as productCollection, j as productCategory, k as productCategoryProduct, an as productOptionValue, ao as variantOptionValue, V as inventoryItem, ab as inventoryLevel, a8 as productSalesChannel, ad as price, ae as priceSet, ac as priceList, v as priceListCustomerGroup } from '../nitro/nitro.mjs';

function minBasePrice(scope) {
  return sql`(
    select min(pr.amount) from ${price} pr
    join ${priceSet} ps on ps.id = pr.price_set_id
    join ${productVariant} pv on pv.id = ps.variant_id
    left join ${priceList} pl on pl.id = pr.price_list_id
    where pv.product_id = "product"."id" and pv.deleted_at is null and pr.deleted_at is null
      and pr.currency_code = ${scope.currencyCode}
      and (pr.region_id is null or pr.region_id = ${scope.regionId})
      and (pr.price_list_id is null or (
        pl.deleted_at is null and pl.status = 'active'
        and (pl.starts_at is null or pl.starts_at <= now()) and (pl.ends_at is null or pl.ends_at >= now())
        and not exists (select 1 from ${priceListCustomerGroup} g where g.price_list_id = pl.id)
      ))
  )`;
}
const variantAvailable = sql`(
  ${productVariant.manageInventory} = false or ${productVariant.allowBackorder} = true or exists (
    select 1 from ${inventoryItem} ii join ${inventoryLevel} il on il.inventory_item_id = ii.id
    where ii.variant_id = "product_variant"."id" group by ii.id having sum(il.stocked - il.reserved) > 0
  )
)`;
function baseFilters(db, scope, q) {
  var _a, _b;
  const p = product;
  const f = [
    isNull(p.deletedAt),
    eq(p.status, "published"),
    exists(db.select({ x: sql`1` }).from(productSalesChannel).where(and(eq(productSalesChannel.productId, p.id), inArray(productSalesChannel.salesChannelId, scope.salesChannelIds))))
  ];
  if ((_a = q.ids) == null ? void 0 : _a.length) f.push(inArray(p.id, q.ids));
  if (q.q) {
    const like = `%${q.q.replace(/[%_]/g, "\\$&")}%`;
    f.push(or(ilike(p.title, like), ilike(p.subtitle, like), ilike(p.description, like)));
  }
  if (q.collectionId) f.push(eq(p.collectionId, q.collectionId));
  if ((_b = q.categoryIds) == null ? void 0 : _b.length) {
    f.push(exists(db.select({ x: sql`1` }).from(productCategoryProduct).where(and(eq(productCategoryProduct.productId, p.id), inArray(productCategoryProduct.categoryId, q.categoryIds)))));
  }
  if (q.inStock) {
    f.push(exists(db.select({ x: sql`1` }).from(productVariant).where(and(eq(productVariant.productId, p.id), isNull(productVariant.deletedAt), variantAvailable))));
  }
  if (q.minPrice !== void 0) f.push(gte(minBasePrice(scope), q.minPrice));
  if (q.maxPrice !== void 0) f.push(lte(minBasePrice(scope), q.maxPrice));
  return f;
}
function optionFilter(db, values) {
  return exists(
    db.select({ x: sql`1` }).from(productVariant).innerJoin(variantOptionValue, eq(variantOptionValue.variantId, productVariant.id)).innerJoin(productOptionValue, eq(productOptionValue.id, variantOptionValue.optionValueId)).where(and(eq(productVariant.productId, product.id), isNull(productVariant.deletedAt), inArray(productOptionValue.value, values)))
  );
}
async function toCards(db, scope, rows) {
  if (!rows.length) return [];
  const variants = await db.select({ id: productVariant.id, productId: productVariant.productId, available: sql`${variantAvailable}` }).from(productVariant).where(and(inArray(productVariant.productId, rows.map((r) => r.id)), isNull(productVariant.deletedAt)));
  const prices = await calculatePrices(db, variants.map((v) => v.id), scope);
  return rows.map((r) => {
    var _a;
    const own = variants.filter((v) => v.productId === r.id);
    const priced = own.map((v) => prices.get(v.id)).filter((x) => Boolean(x));
    const cheapest = (_a = priced.sort((a, b) => a.amount - b.amount)[0]) != null ? _a : null;
    return {
      id: r.id,
      title: r.title,
      handle: r.handle,
      subtitle: r.subtitle,
      thumbnail: r.thumbnail,
      collection: r.collectionHandle ? { title: r.collectionTitle, handle: r.collectionHandle } : null,
      price: cheapest,
      priceVaries: new Set(priced.map((x) => x.amount)).size > 1,
      inStock: own.some((v) => v.available)
    };
  });
}
const cardColumns = {
  id: product.id,
  title: product.title,
  handle: product.handle,
  subtitle: product.subtitle,
  thumbnail: product.thumbnail,
  collectionTitle: productCollection.title,
  collectionHandle: productCollection.handle
};
async function listStoreProducts(db, scope, q) {
  var _a, _b, _c, _d, _e, _f;
  const filters = baseFilters(db, scope, q);
  const where = and(...filters, ((_a = q.optionValues) == null ? void 0 : _a.length) ? optionFilter(db, q.optionValues) : void 0);
  const price = minBasePrice(scope);
  const order = {
    newest: [desc(product.createdAt), desc(product.id)],
    title: [asc(product.title)],
    price_asc: [sql`${price} asc nulls last`, asc(product.title)],
    price_desc: [sql`${price} desc nulls last`, asc(product.title)]
  }[q.order];
  const [rows, [total]] = await Promise.all([
    db.select(cardColumns).from(product).leftJoin(productCollection, eq(productCollection.id, product.collectionId)).where(where).orderBy(...order).limit(q.limit).offset(q.offset),
    db.select({ value: sql`count(*)::int` }).from(product).where(where)
  ]);
  const facetWhere = and(...filters);
  const [optionFacets, [range]] = await Promise.all([
    db.selectDistinct({ title: productOption.title, value: productOptionValue.value, rank: productOptionValue.rank }).from(productOptionValue).innerJoin(productOption, eq(productOption.id, productOptionValue.optionId)).innerJoin(product, eq(product.id, productOption.productId)).where(facetWhere).orderBy(asc(productOption.title), asc(productOptionValue.rank)),
    db.select({ min: sql`min(${price})`, max: sql`max(${price})` }).from(product).where(and(...baseFilters(db, scope, { ...q, minPrice: void 0, maxPrice: void 0 })))
  ]);
  const options = {};
  for (const f of optionFacets) {
    const list = (_c = options[_b = f.title]) != null ? _c : options[_b] = [];
    if (!list.includes(f.value)) list.push(f.value);
  }
  return {
    data: await toCards(db, scope, rows),
    count: (_d = total == null ? void 0 : total.value) != null ? _d : 0,
    facets: { options, price: { min: (_e = range == null ? void 0 : range.min) != null ? _e : null, max: (_f = range == null ? void 0 : range.max) != null ? _f : null, currencyCode: scope.currencyCode } }
  };
}
async function getStoreProduct(db, scope, handle) {
  var _a;
  const [p] = await db.select().from(product).where(and(eq(product.handle, handle), ...baseFilters(db, scope, {})));
  if (!p) throw notFound("Product");
  const [options, variants, images, collection, categories] = await Promise.all([
    db.select().from(productOption).where(eq(productOption.productId, p.id)).orderBy(asc(productOption.rank)),
    db.select({
      id: productVariant.id,
      title: productVariant.title,
      sku: productVariant.sku,
      manageInventory: productVariant.manageInventory,
      allowBackorder: productVariant.allowBackorder,
      rank: productVariant.rank
    }).from(productVariant).where(and(eq(productVariant.productId, p.id), isNull(productVariant.deletedAt))).orderBy(asc(productVariant.rank)),
    db.select({ url: productImage.url, alt: productImage.alt }).from(productImage).where(eq(productImage.productId, p.id)).orderBy(asc(productImage.rank)),
    p.collectionId ? db.select({ id: productCollection.id, title: productCollection.title, handle: productCollection.handle }).from(productCollection).where(eq(productCollection.id, p.collectionId)) : Promise.resolve([]),
    db.select({ id: productCategory.id, name: productCategory.name, handle: productCategory.handle, parentId: productCategory.parentId }).from(productCategoryProduct).innerJoin(productCategory, eq(productCategory.id, productCategoryProduct.categoryId)).where(and(eq(productCategoryProduct.productId, p.id), eq(productCategory.isActive, true), eq(productCategory.isInternal, false)))
  ]);
  const variantIds = variants.map((v) => v.id);
  const [values, links, stock, prices] = await Promise.all([
    options.length ? db.select().from(productOptionValue).where(inArray(productOptionValue.optionId, options.map((o) => o.id))).orderBy(asc(productOptionValue.rank)) : Promise.resolve([]),
    variantIds.length ? db.select().from(variantOptionValue).where(inArray(variantOptionValue.variantId, variantIds)) : Promise.resolve([]),
    variantIds.length ? db.select({ variantId: inventoryItem.variantId, threshold: inventoryItem.lowStockThreshold, available: sql`coalesce(sum(${inventoryLevel.stocked} - ${inventoryLevel.reserved}), 0)::int` }).from(inventoryItem).leftJoin(inventoryLevel, eq(inventoryLevel.inventoryItemId, inventoryItem.id)).where(inArray(inventoryItem.variantId, variantIds)).groupBy(inventoryItem.id) : Promise.resolve([]),
    calculatePrices(db, variantIds, scope)
  ]);
  const valueById = new Map(values.map((v) => [v.id, v]));
  const optionById = new Map(options.map((o) => [o.id, o]));
  const shapedVariants = variants.map((v) => {
    var _a2, _b, _c;
    const s = stock.find((x) => x.variantId === v.id);
    const available = v.manageInventory ? Math.max(0, (_a2 = s == null ? void 0 : s.available) != null ? _a2 : 0) : null;
    const inStock = !v.manageInventory || v.allowBackorder || (available != null ? available : 0) > 0;
    const opts = {};
    for (const l of links.filter((x) => x.variantId === v.id)) {
      const val = valueById.get(l.optionValueId);
      const opt = val && optionById.get(val.optionId);
      if (val && opt) opts[opt.title] = val.value;
    }
    return {
      id: v.id,
      title: v.title,
      sku: v.sku,
      options: opts,
      price: (_b = prices.get(v.id)) != null ? _b : null,
      inStock,
      allowBackorder: v.allowBackorder,
      // Only reveal exact counts when stock is low, as a nudge.
      lowStock: available !== null && available > 0 && available <= ((_c = s == null ? void 0 : s.threshold) != null ? _c : 5) ? available : null
    };
  });
  const relatedWhere = and(
    ...baseFilters(db, scope, {}),
    sql`${product.id} <> ${p.id}`,
    or(
      p.collectionId ? eq(product.collectionId, p.collectionId) : void 0,
      categories.length ? exists(db.select({ x: sql`1` }).from(productCategoryProduct).where(and(eq(productCategoryProduct.productId, product.id), inArray(productCategoryProduct.categoryId, categories.map((c) => c.id))))) : void 0
    )
  );
  const relatedRows = p.collectionId || categories.length ? await db.select(cardColumns).from(product).leftJoin(productCollection, eq(productCollection.id, product.collectionId)).where(relatedWhere).orderBy(desc(product.createdAt)).limit(4) : [];
  return {
    id: p.id,
    title: p.title,
    subtitle: p.subtitle,
    handle: p.handle,
    description: p.description,
    thumbnail: p.thumbnail,
    isGiftcard: p.isGiftcard,
    material: p.material,
    weight: p.weight,
    originCountry: p.originCountry,
    seoTitle: p.seoTitle,
    seoDescription: p.seoDescription,
    images: images.length ? images : p.thumbnail ? [{ url: p.thumbnail, alt: p.title }] : [],
    collection: (_a = collection[0]) != null ? _a : null,
    categories,
    options: options.map((o) => ({ title: o.title, values: values.filter((v) => v.optionId === o.id).map((v) => v.value) })),
    variants: shapedVariants,
    related: await toCards(db, scope, relatedRows)
  };
}
async function categoryWithDescendants(db, rootId) {
  const all = await db.select({ id: productCategory.id, parentId: productCategory.parentId }).from(productCategory).where(and(isNull(productCategory.deletedAt), eq(productCategory.isActive, true)));
  const out = [rootId];
  for (let i = 0; i < out.length; i++) for (const c of all) if (c.parentId === out[i]) out.push(c.id);
  return out;
}

export { categoryWithDescendants as c, getStoreProduct as g, listStoreProducts as l };
//# sourceMappingURL=storefront.mjs.map
