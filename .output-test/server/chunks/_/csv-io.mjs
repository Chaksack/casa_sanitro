import { eq, and, isNull, desc, sql, inArray, asc } from 'drizzle-orm';
import { s as salesChannel, x as customer, Q as order, T as orderItem, aj as productType, l as productCollection, m as product, U as productVariant, ak as productTag, al as productTagLink, am as productOption, an as productOptionValue, ao as variantOptionValue, ad as price, ae as priceSet, V as inventoryItem, ab as inventoryLevel, ap as fromMinor, R as store, aq as toMinor } from '../nitro/nitro.mjs';
import { t as toHandle, p as productInputSchema } from './catalog.mjs';
import { s as saveProduct } from './product.mjs';

function neutralize(value) {
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}
function toCsvCell(value) {
  if (value === null || value === void 0) return "";
  const s = neutralize(String(value));
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
function stringifyCsv(rows) {
  return rows.map((r) => r.map(toCsvCell).join(",")).join("\r\n") + "\r\n";
}

const OPTION_SLOTS = [1, 2, 3];
function productCsvHeader(currencies) {
  return ["handle", "title", "subtitle", "description", "status", "collection", "type", "tags", ...OPTION_SLOTS.flatMap((n) => [`option${n}_name`, `option${n}_value`]), "sku", "barcode", "manage_inventory", ...currencies.map((c) => `price_${c.toLowerCase()}`), "stock"];
}
async function exportProductsChunk(db, offset, limit, currencies) {
  var _a, _b;
  const products = await db.select({ p: product, collection: productCollection.handle, type: productType.value }).from(product).leftJoin(productCollection, eq(productCollection.id, product.collectionId)).leftJoin(productType, eq(productType.id, product.typeId)).where(isNull(product.deletedAt)).orderBy(asc(product.createdAt), asc(product.id)).limit(limit).offset(offset);
  const [{ total } = { total: 0 }] = await db.select({ total: sql`count(*)::int` }).from(product).where(isNull(product.deletedAt));
  const ids = products.map((r) => r.p.id);
  if (!ids.length) return { csv: offset === 0 ? stringifyCsv([productCsvHeader(currencies)]) : "", nextOffset: null, total };
  const [variants, tags, options, values, links, prices, stock] = await Promise.all([
    db.select().from(productVariant).where(and(inArray(productVariant.productId, ids), isNull(productVariant.deletedAt))).orderBy(asc(productVariant.rank)),
    db.select({ productId: productTagLink.productId, value: productTag.value }).from(productTagLink).innerJoin(productTag, eq(productTag.id, productTagLink.tagId)).where(inArray(productTagLink.productId, ids)),
    db.select().from(productOption).where(inArray(productOption.productId, ids)).orderBy(asc(productOption.rank)),
    db.select({ id: productOptionValue.id, optionId: productOptionValue.optionId, value: productOptionValue.value }).from(productOptionValue).innerJoin(productOption, eq(productOption.id, productOptionValue.optionId)).where(inArray(productOption.productId, ids)),
    db.select({ variantId: variantOptionValue.variantId, optionValueId: variantOptionValue.optionValueId }).from(variantOptionValue).innerJoin(productVariant, eq(productVariant.id, variantOptionValue.variantId)).where(inArray(productVariant.productId, ids)),
    db.select({ variantId: priceSet.variantId, amount: price.amount, currencyCode: price.currencyCode }).from(price).innerJoin(priceSet, eq(priceSet.id, price.priceSetId)).innerJoin(productVariant, eq(productVariant.id, priceSet.variantId)).where(and(inArray(productVariant.productId, ids), isNull(price.priceListId), isNull(price.regionId), isNull(price.deletedAt))),
    db.select({ variantId: inventoryItem.variantId, stocked: sql`coalesce(sum(${inventoryLevel.stocked}), 0)::int` }).from(inventoryItem).leftJoin(inventoryLevel, eq(inventoryLevel.inventoryItemId, inventoryItem.id)).innerJoin(productVariant, eq(productVariant.id, inventoryItem.variantId)).where(inArray(productVariant.productId, ids)).groupBy(inventoryItem.variantId)
  ]);
  const rows = offset === 0 ? [productCsvHeader(currencies)] : [];
  for (const { p, collection, type } of products) {
    const opts = options.filter((o) => o.productId === p.id);
    for (const [vi, v] of variants.filter((x) => x.productId === p.id).entries()) {
      const vValues = links.filter((l) => l.variantId === v.id).map((l) => values.find((x) => x.id === l.optionValueId)).filter(Boolean);
      const optionCells = OPTION_SLOTS.flatMap((n) => {
        var _a2, _b2;
        const o = opts[n - 1];
        return o ? [o.title, (_b2 = (_a2 = vValues.find((x) => x.optionId === o.id)) == null ? void 0 : _a2.value) != null ? _b2 : ""] : ["", ""];
      });
      const first = vi === 0;
      rows.push([
        p.handle,
        first ? p.title : "",
        first ? p.subtitle : "",
        first ? p.description : "",
        first ? p.status : "",
        first ? collection : "",
        first ? type : "",
        first ? tags.filter((x) => x.productId === p.id).map((x) => x.value).join(", ") : "",
        ...optionCells,
        v.sku,
        v.barcode,
        v.manageInventory ? "true" : "false",
        ...currencies.map((c) => {
          const pr = prices.find((x) => x.variantId === v.id && x.currencyCode === c);
          return pr ? fromMinor(pr.amount, c) : "";
        }),
        v.manageInventory ? (_b = (_a = stock.find((s) => s.variantId === v.id)) == null ? void 0 : _a.stocked) != null ? _b : 0 : ""
      ]);
    }
  }
  const next = offset + products.length;
  return { csv: stringifyCsv(rows), nextOffset: next < total ? next : null, total };
}
async function exportOrdersChunk(db, offset, limit) {
  var _a, _b, _c, _d, _e;
  const rows = await db.select({ o: order, firstName: customer.firstName, lastName: customer.lastName, channel: salesChannel.name }).from(order).leftJoin(customer, eq(customer.id, order.customerId)).leftJoin(salesChannel, eq(salesChannel.id, order.salesChannelId)).where(and(isNull(order.deletedAt), eq(order.isDraft, false))).orderBy(desc(order.createdAt), desc(order.id)).limit(limit).offset(offset);
  const [{ total } = { total: 0 }] = await db.select({ total: sql`count(*)::int` }).from(order).where(and(isNull(order.deletedAt), eq(order.isDraft, false)));
  const ids = rows.map((r) => r.o.id);
  const counts = ids.length ? await db.select({ orderId: orderItem.orderId, n: sql`sum(${orderItem.quantity})::int` }).from(orderItem).where(inArray(orderItem.orderId, ids)).groupBy(orderItem.orderId) : [];
  const header = ["order", "created_at", "email", "customer", "status", "payment_status", "fulfillment_status", "sales_channel", "country", "currency", "items", "subtotal", "discount", "shipping", "tax", "total", "refunded", "promo_codes"];
  const out = offset === 0 ? [header] : [];
  for (const { o, firstName, lastName, channel } of rows) {
    const m = (n) => fromMinor(n, o.currencyCode);
    out.push([o.displayId, o.createdAt.toISOString(), o.email, [firstName, lastName].filter(Boolean).join(" "), o.status, o.paymentStatus, o.fulfillmentStatus, channel, (_c = (_b = (_a = o.shippingAddress) == null ? void 0 : _a.countryCode) == null ? void 0 : _b.toUpperCase()) != null ? _c : "", o.currencyCode, (_e = (_d = counts.find((c) => c.orderId === o.id)) == null ? void 0 : _d.n) != null ? _e : 0, m(o.itemSubtotal), m(o.discountTotal), m(o.shippingTotal), m(o.taxTotal), m(o.total), m(o.refundedTotal), o.promoCodes.join(" ")]);
  }
  const next = offset + rows.length;
  return { csv: stringifyCsv(out), nextOffset: next < total ? next : null, total };
}
async function rowsToProductInput(db, rows, currencies, existingId) {
  var _a, _b, _c;
  const head = rows[0];
  const optionTitles = OPTION_SLOTS.map((n) => head[`option${n}_name`]).filter((x) => Boolean(x));
  const options = optionTitles.map((title, i) => ({ title, values: [...new Set(rows.map((r) => r[`option${i + 1}_value`]).filter((x) => Boolean(x)))] }));
  const [collection] = head.collection ? await db.select({ id: productCollection.id }).from(productCollection).where(eq(productCollection.handle, head.collection)) : [];
  let typeId = null;
  if (head.type) {
    const [ty] = await db.insert(productType).values({ value: head.type }).onConflictDoUpdate({ target: productType.value, set: { deletedAt: null } }).returning({ id: productType.id });
    typeId = ty.id;
  }
  const existingVariants = existingId ? await db.select({ id: productVariant.id, sku: productVariant.sku }).from(productVariant).where(and(eq(productVariant.productId, existingId), isNull(productVariant.deletedAt))) : [];
  const [loc] = await db.select({ id: store.defaultLocationId }).from(store).limit(1);
  const input = {
    title: head.title || head.handle,
    subtitle: head.subtitle || null,
    handle: toHandle(head.handle),
    description: head.description || null,
    status: ["draft", "proposed", "published", "rejected"].includes((_a = head.status) != null ? _a : "") ? head.status : "draft",
    collectionId: (_b = collection == null ? void 0 : collection.id) != null ? _b : null,
    typeId,
    tags: ((_c = head.tags) != null ? _c : "").split(",").map((x) => x.trim()).filter(Boolean),
    options,
    variants: rows.map((r) => {
      var _a2, _b2;
      const manage = ((_a2 = r.manage_inventory) != null ? _a2 : "true").toLowerCase() !== "false";
      return {
        id: (_b2 = existingVariants.find((v) => v.sku && v.sku === r.sku)) == null ? void 0 : _b2.id,
        sku: r.sku || null,
        barcode: r.barcode || null,
        manageInventory: manage,
        allowBackorder: false,
        options: Object.fromEntries(optionTitles.map((title, i) => {
          var _a3;
          return [title, (_a3 = r[`option${i + 1}_value`]) != null ? _a3 : ""];
        })),
        prices: currencies.filter((c) => r[`price_${c.toLowerCase()}`]).map((c) => ({ amount: toMinor(r[`price_${c.toLowerCase()}`], c), currencyCode: c })),
        inventory: manage && r.stock !== void 0 && r.stock !== "" && (loc == null ? void 0 : loc.id) ? [{ locationId: loc.id, stocked: Math.max(0, Math.floor(Number(r.stock) || 0)) }] : void 0
      };
    })
  };
  return productInputSchema.parse(input);
}
async function importProductGroup(db, withTx, rows, currencies, dryRun) {
  var _a, _b, _c, _d, _e;
  const handle = toHandle((_b = (_a = rows[0]) == null ? void 0 : _a.handle) != null ? _b : "");
  if (!handle) return { handle: (_d = (_c = rows[0]) == null ? void 0 : _c.handle) != null ? _d : "", action: "error", message: "Missing handle" };
  try {
    const [existing] = await db.select({ id: product.id }).from(product).where(and(eq(product.handle, handle), isNull(product.deletedAt)));
    const input = await rowsToProductInput(db, rows, currencies, (_e = existing == null ? void 0 : existing.id) != null ? _e : null);
    if (dryRun) return { handle, action: existing ? "updated" : "created", message: `${input.variants.length} variant(s)` };
    await withTx((tx) => saveProduct(tx, input, existing == null ? void 0 : existing.id));
    return { handle, action: existing ? "updated" : "created", message: `${input.variants.length} variant(s)` };
  } catch (err) {
    const issues = err.issues;
    return { handle, action: "error", message: issues ? issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ") : err instanceof Error ? err.message : "Failed" };
  }
}

export { exportProductsChunk as a, exportOrdersChunk as e, importProductGroup as i };
//# sourceMappingURL=csv-io.mjs.map
