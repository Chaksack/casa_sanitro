import { and, isNull, isNotNull, lt, inArray, eq } from 'drizzle-orm';
import { a as releaseAt } from './inventory.mjs';
import { a9 as cart, W as reservation, X as paymentCollection } from '../nitro/nitro.mjs';

async function releaseStaleReservations(db, now = /* @__PURE__ */ new Date()) {
  const stale = await db.select().from(reservation).where(and(isNull(reservation.orderId), isNotNull(reservation.expiresAt), lt(reservation.expiresAt, now))).limit(500);
  for (const r of stale) {
    const [gone] = await db.delete(reservation).where(eq(reservation.id, r.id)).returning({ id: reservation.id });
    if (gone) await releaseAt(db, r.inventoryItemId, r.locationId, r.quantity);
  }
  return { released: stale.length };
}
async function expireCarts(db, now = /* @__PURE__ */ new Date()) {
  const expired = await db.select({ id: cart.id }).from(cart).where(and(isNull(cart.completedAt), isNotNull(cart.expiresAt), lt(cart.expiresAt, now))).limit(500);
  if (!expired.length) return { expired: 0 };
  const ids = expired.map((c) => c.id);
  const reservations = await db.select().from(reservation).where(and(inArray(reservation.cartId, ids), isNull(reservation.orderId)));
  for (const r of reservations) {
    const [gone] = await db.delete(reservation).where(eq(reservation.id, r.id)).returning({ id: reservation.id });
    if (gone) await releaseAt(db, r.inventoryItemId, r.locationId, r.quantity);
  }
  await db.delete(paymentCollection).where(and(inArray(paymentCollection.cartId, ids), isNull(paymentCollection.orderId)));
  await db.delete(cart).where(inArray(cart.id, ids));
  return { expired: ids.length };
}

export { expireCarts as e, releaseStaleReservations as r };
//# sourceMappingURL=maintenance.mjs.map
