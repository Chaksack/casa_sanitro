import { and, eq, isNull, asc, inArray, exists, sql, or, ilike, desc, count, ne, notInArray } from 'drizzle-orm';
import { t as toHandle } from './catalog.mjs';
import { m as product, n as notFound, am as productOption, U as productVariant, ar as productImage, j as productCategory, k as productCategoryProduct, ak as productTag, al as productTagLink, s as salesChannel, a8 as productSalesChannel, l as productCollection, aj as productType, an as productOptionValue, ao as variantOptionValue, ad as price, ae as priceSet, V as inventoryItem, ab as inventoryLevel, c as conflict, as as shippingProfile } from '../nitro/nitro.mjs';

function inventoryStatus(s) {
  if (s.managed === 0) return "not_tracked";
  if (s.available <= 0) return "out_of_stock";
  if (s.low) return "low_stock";
  return "in_stock";
}
async function listProducts(db, q) {
  var _a, _b;
  const p = product;
  const filters = [isNull(p.deletedAt)];
  if (q.status) filters.push(eq(p.status, q.status));
  if (q.collectionId) filters.push(eq(p.collectionId, q.collectionId));
  if (q.salesChannelId) {
    filters.push(
      exists(
        db.select({ x: sql`1` }).from(productSalesChannel).where(and(eq(productSalesChannel.productId, p.id), eq(productSalesChannel.salesChannelId, q.salesChannelId)))
      )
    );
  }
  if (q.q) {
    const like = `%${q.q.replace(/[%_]/g, "\\$&")}%`;
    filters.push(
      or(
        ilike(p.title, like),
        ilike(p.handle, like),
        exists(
          db.select({ x: sql`1` }).from(productVariant).where(and(eq(productVariant.productId, p.id), isNull(productVariant.deletedAt), ilike(productVariant.sku, like)))
        )
      )
    );
  }
  const where = and(...filters);
  const orderCol = { created_at: p.createdAt, title: p.title, updated_at: p.updatedAt }[q.order.replace("-", "")];
  const [rows, [total]] = await Promise.all([
    db.select({
      id: p.id,
      title: p.title,
      handle: p.handle,
      status: p.status,
      thumbnail: p.thumbnail,
      isGiftcard: p.isGiftcard,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
      collectionId: p.collectionId,
      collectionTitle: productCollection.title
    }).from(p).leftJoin(productCollection, eq(productCollection.id, p.collectionId)).where(where).orderBy(q.order.startsWith("-") ? desc(orderCol) : asc(orderCol), desc(p.id)).limit(q.limit).offset(q.offset),
    db.select({ value: count() }).from(p).where(where)
  ]);
  const ids = rows.map((r) => r.id);
  if (!ids.length) return { data: [], count: (_a = total == null ? void 0 : total.value) != null ? _a : 0 };
  const avail = db.select({
    itemId: inventoryLevel.inventoryItemId,
    available: sql`sum(${inventoryLevel.stocked} - ${inventoryLevel.reserved})::int`.as("available")
  }).from(inventoryLevel).groupBy(inventoryLevel.inventoryItemId).as("avail");
  const v = productVariant;
  const [stock, channels] = await Promise.all([
    db.select({
      productId: v.productId,
      variants: sql`count(*)::int`,
      managed: sql`(count(*) filter (where ${v.manageInventory}))::int`,
      available: sql`coalesce(sum(${avail.available}) filter (where ${v.manageInventory}), 0)::int`,
      low: sql`coalesce(bool_or(${v.manageInventory} and coalesce(${avail.available}, 0) <= ${inventoryItem.lowStockThreshold}), false)`
    }).from(v).leftJoin(inventoryItem, eq(inventoryItem.variantId, v.id)).leftJoin(avail, eq(avail.itemId, inventoryItem.id)).where(and(inArray(v.productId, ids), isNull(v.deletedAt))).groupBy(v.productId),
    db.select({ productId: productSalesChannel.productId, id: salesChannel.id, name: salesChannel.name }).from(productSalesChannel).innerJoin(salesChannel, eq(salesChannel.id, productSalesChannel.salesChannelId)).where(inArray(productSalesChannel.productId, ids))
  ]);
  const data = rows.map((r) => {
    var _a2;
    const s = (_a2 = stock.find((x) => x.productId === r.id)) != null ? _a2 : { variants: 0, managed: 0, available: 0, low: false };
    return {
      ...r,
      variantCount: s.variants,
      inventory: { status: inventoryStatus(s), available: s.available, managedVariants: s.managed },
      salesChannels: channels.filter((c) => c.productId === r.id).map(({ id, name }) => ({ id, name }))
    };
  });
  return { data, count: (_b = total == null ? void 0 : total.value) != null ? _b : 0 };
}
async function getProductDetail(db, id) {
  var _a, _b;
  const [product$1] = await db.select().from(product).where(and(eq(product.id, id), isNull(product.deletedAt)));
  if (!product$1) throw notFound("Product");
  const [options, variants, images, categories, tags, channels, collection, type] = await Promise.all([
    db.select().from(productOption).where(eq(productOption.productId, id)).orderBy(asc(productOption.rank)),
    db.select().from(productVariant).where(and(eq(productVariant.productId, id), isNull(productVariant.deletedAt))).orderBy(asc(productVariant.rank)),
    db.select().from(productImage).where(eq(productImage.productId, id)).orderBy(asc(productImage.rank)),
    db.select({ id: productCategory.id, name: productCategory.name, handle: productCategory.handle }).from(productCategoryProduct).innerJoin(productCategory, eq(productCategory.id, productCategoryProduct.categoryId)).where(eq(productCategoryProduct.productId, id)),
    db.select({ id: productTag.id, value: productTag.value }).from(productTagLink).innerJoin(productTag, eq(productTag.id, productTagLink.tagId)).where(eq(productTagLink.productId, id)),
    db.select({ id: salesChannel.id, name: salesChannel.name }).from(productSalesChannel).innerJoin(salesChannel, eq(salesChannel.id, productSalesChannel.salesChannelId)).where(eq(productSalesChannel.productId, id)),
    product$1.collectionId ? db.select().from(productCollection).where(eq(productCollection.id, product$1.collectionId)) : Promise.resolve([]),
    product$1.typeId ? db.select().from(productType).where(eq(productType.id, product$1.typeId)) : Promise.resolve([])
  ]);
  const optionIds = options.map((o) => o.id);
  const variantIds = variants.map((v) => v.id);
  const [values, links, prices, items] = await Promise.all([
    optionIds.length ? db.select().from(productOptionValue).where(inArray(productOptionValue.optionId, optionIds)).orderBy(asc(productOptionValue.rank)) : Promise.resolve([]),
    variantIds.length ? db.select().from(variantOptionValue).where(inArray(variantOptionValue.variantId, variantIds)) : Promise.resolve([]),
    variantIds.length ? db.select({ variantId: priceSet.variantId, amount: price.amount, currencyCode: price.currencyCode, regionId: price.regionId, minQuantity: price.minQuantity, maxQuantity: price.maxQuantity, priceListId: price.priceListId }).from(price).innerJoin(priceSet, eq(priceSet.id, price.priceSetId)).where(and(inArray(priceSet.variantId, variantIds), isNull(price.deletedAt))) : Promise.resolve([]),
    variantIds.length ? db.select().from(inventoryItem).where(inArray(inventoryItem.variantId, variantIds)) : Promise.resolve([])
  ]);
  const levels = items.length ? await db.select().from(inventoryLevel).where(inArray(inventoryLevel.inventoryItemId, items.map((i) => i.id))) : [];
  const valueById = new Map(values.map((v) => [v.id, v]));
  const optionById = new Map(options.map((o) => [o.id, o]));
  return {
    ...product$1,
    collection: (_a = collection[0]) != null ? _a : null,
    type: (_b = type[0]) != null ? _b : null,
    images: images.map(({ id: id2, url, alt, rank }) => ({ id: id2, url, alt, rank })),
    categories,
    categoryIds: categories.map((c) => c.id),
    tags: tags.map((x) => x.value),
    salesChannels: channels,
    salesChannelIds: channels.map((c) => c.id),
    options: options.map((o) => ({ id: o.id, title: o.title, values: values.filter((v) => v.optionId === o.id).map((v) => v.value) })),
    variants: variants.map((v) => {
      var _a2, _b2;
      const item = items.find((i) => i.variantId === v.id);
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
        barcode: v.barcode,
        manageInventory: v.manageInventory,
        allowBackorder: v.allowBackorder,
        weight: v.weight,
        options: opts,
        prices: prices.filter((p) => p.variantId === v.id && !p.priceListId).map(({ amount, currencyCode, regionId, minQuantity, maxQuantity }) => ({ amount, currencyCode, regionId, minQuantity, maxQuantity })),
        inventoryItemId: (_a2 = item == null ? void 0 : item.id) != null ? _a2 : null,
        lowStockThreshold: (_b2 = item == null ? void 0 : item.lowStockThreshold) != null ? _b2 : null,
        inventory: item ? levels.filter((l) => l.inventoryItemId === item.id).map((l) => ({ locationId: l.locationId, stocked: l.stocked, reserved: l.reserved, incoming: l.incoming })) : []
      };
    })
  };
}
function combos(options) {
  return options.reduce((acc, o) => acc.flatMap((c) => o.values.map((_, i) => [...c, i])), [[]]);
}
function resolveVariants(input) {
  if (input.variants.length) return input.variants;
  if (!input.options.length) return [{ title: "Default", options: {}, prices: [], manageInventory: !input.isGiftcard, allowBackorder: false }];
  return combos(input.options).map((c) => ({
    options: Object.fromEntries(c.map((vi, oi) => [input.options[oi].title, input.options[oi].values[vi]])),
    prices: [],
    manageInventory: !input.isGiftcard,
    allowBackorder: false
  }));
}
async function saveProduct(tx, input, id) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
  const handle = input.handle || toHandle(input.title) || `product-${Date.now()}`;
  const [taken] = await tx.select({ id: product.id }).from(product).where(and(eq(product.handle, handle), id ? ne(product.id, id) : void 0));
  if (taken) throw conflict(`The handle "${handle}" is already used by another product`, [{ path: "handle", message: "Handle is taken" }]);
  const variants = resolveVariants(input);
  const skus = variants.map((v) => v.sku).filter((s) => Boolean(s));
  if (skus.length) {
    const keepIds = variants.map((v) => v.id).filter((x) => Boolean(x));
    const clash = await tx.select({ sku: productVariant.sku }).from(productVariant).where(and(inArray(productVariant.sku, skus), isNull(productVariant.deletedAt), keepIds.length ? notInArray(productVariant.id, keepIds) : void 0));
    if (clash.length) throw conflict(`SKU already in use: ${clash.map((c) => c.sku).join(", ")}`, [{ path: "variants", message: "SKU already in use" }]);
  }
  const fields = {
    title: input.title,
    subtitle: (_a = input.subtitle) != null ? _a : null,
    handle,
    description: (_b = input.description) != null ? _b : null,
    status: input.status,
    thumbnail: input.thumbnail || ((_c = input.images[0]) == null ? void 0 : _c.url) || null,
    isGiftcard: input.isGiftcard,
    discountable: input.discountable,
    weight: (_d = input.weight) != null ? _d : null,
    length: (_e = input.length) != null ? _e : null,
    height: (_f = input.height) != null ? _f : null,
    width: (_g = input.width) != null ? _g : null,
    material: (_h = input.material) != null ? _h : null,
    originCountry: input.originCountry || null,
    hsCode: (_i = input.hsCode) != null ? _i : null,
    typeId: input.typeId || null,
    collectionId: input.collectionId || null,
    seoTitle: (_j = input.seoTitle) != null ? _j : null,
    seoDescription: (_k = input.seoDescription) != null ? _k : null
  };
  let productId = id;
  if (productId) {
    const [row] = await tx.update(product).set(fields).where(and(eq(product.id, productId), isNull(product.deletedAt))).returning({ id: product.id });
    if (!row) throw notFound("Product");
  } else {
    const [profile] = await tx.select({ id: shippingProfile.id }).from(shippingProfile).where(eq(shippingProfile.type, input.isGiftcard ? "gift_card" : "default")).limit(1);
    const [row] = await tx.insert(product).values({ ...fields, shippingProfileId: (_l = profile == null ? void 0 : profile.id) != null ? _l : null }).returning({ id: product.id });
    productId = row.id;
  }
  const pid = productId;
  await tx.delete(productCategoryProduct).where(eq(productCategoryProduct.productId, pid));
  if (input.categoryIds.length) await tx.insert(productCategoryProduct).values([...new Set(input.categoryIds)].map((categoryId) => ({ categoryId, productId: pid })));
  await tx.delete(productTagLink).where(eq(productTagLink.productId, pid));
  const tagValues = [...new Set(input.tags.map((x) => x.toLowerCase()))];
  if (tagValues.length) {
    await tx.insert(productTag).values(tagValues.map((value) => ({ value }))).onConflictDoNothing({ target: productTag.value });
    const tagRows = await tx.select({ id: productTag.id }).from(productTag).where(inArray(productTag.value, tagValues));
    await tx.insert(productTagLink).values(tagRows.map((r) => ({ productId: pid, tagId: r.id })));
  }
  await tx.delete(productSalesChannel).where(eq(productSalesChannel.productId, pid));
  if (input.salesChannelIds.length) await tx.insert(productSalesChannel).values([...new Set(input.salesChannelIds)].map((salesChannelId) => ({ productId: pid, salesChannelId })));
  await tx.delete(productImage).where(eq(productImage.productId, pid));
  if (input.images.length) await tx.insert(productImage).values(input.images.map((img, rank) => {
    var _a2;
    return { productId: pid, url: img.url, alt: (_a2 = img.alt) != null ? _a2 : null, rank };
  }));
  const existingOptions = await tx.select().from(productOption).where(eq(productOption.productId, pid));
  const valueIdByKey = /* @__PURE__ */ new Map();
  const keptOptionIds = [];
  for (const [rank, o] of input.options.entries()) {
    let opt = existingOptions.find((e) => e.title.toLowerCase() === o.title.toLowerCase());
    if (opt) await tx.update(productOption).set({ title: o.title, rank }).where(eq(productOption.id, opt.id));
    else opt = (await tx.insert(productOption).values({ productId: pid, title: o.title, rank }).returning())[0];
    keptOptionIds.push(opt.id);
    const existingValues = await tx.select().from(productOptionValue).where(eq(productOptionValue.optionId, opt.id));
    const keptValueIds = [];
    for (const [vrank, value] of o.values.entries()) {
      let val = existingValues.find((e) => e.value.toLowerCase() === value.toLowerCase());
      if (val) await tx.update(productOptionValue).set({ value, rank: vrank }).where(eq(productOptionValue.id, val.id));
      else val = (await tx.insert(productOptionValue).values({ optionId: opt.id, value, rank: vrank }).returning())[0];
      keptValueIds.push(val.id);
      valueIdByKey.set(`${o.title}\0${value}`, val.id);
    }
    const dropValues = existingValues.filter((e) => !keptValueIds.includes(e.id)).map((e) => e.id);
    if (dropValues.length) await tx.delete(productOptionValue).where(inArray(productOptionValue.id, dropValues));
  }
  const dropOptions = existingOptions.filter((e) => !keptOptionIds.includes(e.id)).map((e) => e.id);
  if (dropOptions.length) await tx.delete(productOption).where(inArray(productOption.id, dropOptions));
  const existingVariants = await tx.select().from(productVariant).where(and(eq(productVariant.productId, pid), isNull(productVariant.deletedAt)));
  const keptVariantIds = [];
  for (const [rank, v] of variants.entries()) {
    const title = v.title || input.options.map((o) => v.options[o.title]).join(" / ") || "Default";
    const vf = { title, sku: v.sku || null, barcode: v.barcode || null, manageInventory: v.manageInventory, allowBackorder: v.allowBackorder, weight: (_m = v.weight) != null ? _m : null, rank };
    const existing = v.id ? existingVariants.find((e) => e.id === v.id) : void 0;
    const variantId = existing ? (await tx.update(productVariant).set(vf).where(eq(productVariant.id, existing.id)).returning({ id: productVariant.id }))[0].id : (await tx.insert(productVariant).values({ ...vf, productId: pid }).returning({ id: productVariant.id }))[0].id;
    keptVariantIds.push(variantId);
    await tx.delete(variantOptionValue).where(eq(variantOptionValue.variantId, variantId));
    const valueIds = input.options.map((o) => valueIdByKey.get(`${o.title}\0${v.options[o.title]}`)).filter((x) => Boolean(x));
    if (valueIds.length) await tx.insert(variantOptionValue).values(valueIds.map((optionValueId) => ({ variantId, optionValueId })));
    const [set] = await tx.insert(priceSet).values({ variantId }).onConflictDoUpdate({ target: priceSet.variantId, set: { updatedAt: /* @__PURE__ */ new Date() } }).returning({ id: priceSet.id });
    await tx.delete(price).where(and(eq(price.priceSetId, set.id), isNull(price.priceListId)));
    if (v.prices.length) {
      await tx.insert(price).values(
        v.prices.map((p) => {
          var _a2, _b2;
          return { priceSetId: set.id, amount: p.amount, currencyCode: p.currencyCode, regionId: p.regionId || null, minQuantity: (_a2 = p.minQuantity) != null ? _a2 : null, maxQuantity: (_b2 = p.maxQuantity) != null ? _b2 : null };
        })
      );
    }
    if (v.manageInventory) {
      const [item] = await tx.insert(inventoryItem).values({ variantId, sku: vf.sku }).onConflictDoUpdate({ target: inventoryItem.variantId, set: { sku: vf.sku } }).returning({ id: inventoryItem.id });
      for (const lvl of (_n = v.inventory) != null ? _n : []) {
        await tx.insert(inventoryLevel).values({ inventoryItemId: item.id, locationId: lvl.locationId, stocked: lvl.stocked }).onConflictDoUpdate({ target: [inventoryLevel.inventoryItemId, inventoryLevel.locationId], set: { stocked: lvl.stocked } });
      }
    }
  }
  const dropVariants = existingVariants.filter((e) => !keptVariantIds.includes(e.id)).map((e) => e.id);
  if (dropVariants.length) {
    await tx.update(productVariant).set({ deletedAt: /* @__PURE__ */ new Date(), sku: null }).where(inArray(productVariant.id, dropVariants));
  }
  return { id: pid, created: !id };
}
async function deleteProduct(tx, id) {
  const [row] = await tx.update(product).set({ deletedAt: /* @__PURE__ */ new Date(), handle: sql`${product.handle} || '-deleted-' || ${product.id}` }).where(and(eq(product.id, id), isNull(product.deletedAt))).returning({ id: product.id });
  if (!row) throw notFound("Product");
  await tx.update(productVariant).set({ deletedAt: /* @__PURE__ */ new Date(), sku: null }).where(eq(productVariant.productId, id));
}

export { deleteProduct as d, getProductDetail as g, listProducts as l, saveProduct as s };
//# sourceMappingURL=product.mjs.map
