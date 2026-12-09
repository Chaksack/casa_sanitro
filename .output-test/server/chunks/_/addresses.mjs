import { and, eq, ne } from 'drizzle-orm';
import { P as customerAddress } from '../nitro/nitro.mjs';

async function clearOtherDefaults(db, customerId, keepId, flags) {
  if (flags.isDefaultShipping) {
    await db.update(customerAddress).set({ isDefaultShipping: false }).where(and(eq(customerAddress.customerId, customerId), ne(customerAddress.id, keepId)));
  }
  if (flags.isDefaultBilling) {
    await db.update(customerAddress).set({ isDefaultBilling: false }).where(and(eq(customerAddress.customerId, customerId), ne(customerAddress.id, keepId)));
  }
}

export { clearOtherDefaults as c };
//# sourceMappingURL=addresses.mjs.map
