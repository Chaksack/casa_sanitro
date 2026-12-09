import { u as useDb, Q as order } from '../nitro/nitro.mjs';
import { and, eq } from 'drizzle-orm';

async function isOrderOwner(orderId, customerId) {
  const [row] = await useDb().select({ id: order.id }).from(order).where(and(eq(order.id, orderId), eq(order.customerId, customerId)));
  return Boolean(row);
}

export { isOrderOwner as i };
//# sourceMappingURL=orders.mjs.map
