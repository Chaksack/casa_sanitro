import { eq, and, inArray, isNull, ne } from 'drizzle-orm';
import { c as countryName } from './countries.mjs';
import { q as currency, e as badRequest, r as region, o as regionCountry, c as conflict, n as notFound, aP as regionPaymentProvider, $ as taxRate } from '../nitro/nitro.mjs';

async function saveRegion(tx, input, id) {
  const [cur] = await tx.select({ code: currency.code }).from(currency).where(eq(currency.code, input.currencyCode));
  if (!cur) throw badRequest(`Currency ${input.currencyCode} is not enabled`, [{ path: "currencyCode", message: "Unknown currency" }]);
  const countries = [...new Set(input.countries)];
  if (countries.length) {
    const taken = await tx.select({ iso2: regionCountry.iso2, regionName: region.name }).from(regionCountry).innerJoin(region, eq(region.id, regionCountry.regionId)).where(and(inArray(regionCountry.iso2, countries), isNull(region.deletedAt), id ? ne(regionCountry.regionId, id) : void 0));
    if (taken.length) {
      throw conflict(`${taken.map((x) => `${countryName(x.iso2)} (${x.regionName})`).join(", ")} already belong to another region`, [{ path: "countries", message: "Country already in another region" }]);
    }
  }
  const fields = { name: input.name, currencyCode: input.currencyCode, taxInclusive: input.taxInclusive, automaticTaxes: input.automaticTaxes };
  let regionId = id;
  if (regionId) {
    const [row] = await tx.update(region).set(fields).where(and(eq(region.id, regionId), isNull(region.deletedAt))).returning({ id: region.id });
    if (!row) throw notFound("Region");
  } else {
    regionId = (await tx.insert(region).values(fields).returning({ id: region.id }))[0].id;
  }
  const rid = regionId;
  await tx.update(regionCountry).set({ regionId: null }).where(eq(regionCountry.regionId, rid));
  for (const iso2 of countries) {
    await tx.insert(regionCountry).values({ iso2, name: countryName(iso2), regionId: rid }).onConflictDoUpdate({ target: regionCountry.iso2, set: { regionId: rid } });
  }
  await tx.delete(regionPaymentProvider).where(eq(regionPaymentProvider.regionId, rid));
  if (input.paymentProviders.length) await tx.insert(regionPaymentProvider).values([...new Set(input.paymentProviders)].map((providerId) => ({ regionId: rid, providerId })));
  if (input.defaultTaxRate) await tx.insert(taxRate).values({ ...input.defaultTaxRate, regionId: rid, isDefault: true });
  return rid;
}

export { saveRegion as s };
//# sourceMappingURL=region2.mjs.map
