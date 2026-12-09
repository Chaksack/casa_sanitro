import { u as useDb, R as store, at as storeCurrency } from '../nitro/nitro.mjs';
import { isNull, eq, asc } from 'drizzle-orm';

async function storeCurrencies() {
  const db = useDb();
  const [s] = await db.select({ id: store.id }).from(store).where(isNull(store.deletedAt)).limit(1);
  if (!s) return ["GHS"];
  const rows = await db.select({ code: storeCurrency.currencyCode }).from(storeCurrency).where(eq(storeCurrency.storeId, s.id)).orderBy(asc(storeCurrency.currencyCode));
  return rows.map((r) => r.code);
}

export { storeCurrencies as s };
//# sourceMappingURL=currencies.mjs.map
