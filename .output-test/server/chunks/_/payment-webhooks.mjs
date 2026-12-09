import { eq, sql, and } from 'drizzle-orm';
import { c as completeCart } from './checkout2.mjs';
import { aZ as idempotencyKey, a$ as paymentSession, X as paymentCollection, Y as payment, _ as orderEvent, Q as order, Z as orderTransaction } from '../nitro/nitro.mjs';

async function handlePaymentWebhook(deps, providerId, evt) {
  var _a;
  const { db } = deps;
  const key = `webhook:${providerId}:${evt.id}`;
  const [claimed] = await db.insert(idempotencyKey).values({ key, scope: `webhook:${providerId}`, requestHash: evt.id, responseStatus: 200 }).onConflictDoNothing().returning({ key: idempotencyKey.key });
  if (!claimed) return { processed: false, reason: "duplicate" };
  if (evt.type === "ignored") return { processed: false, reason: "ignored" };
  const [session] = evt.sessionId ? await db.select().from(paymentSession).where(eq(paymentSession.id, evt.sessionId)) : evt.providerReference ? await db.select().from(paymentSession).where(sql`${paymentSession.data}->>'paymentIntentId' = ${evt.providerReference} or ${paymentSession.data}->>'reference' = ${evt.providerReference}`) : [];
  if (!session) return { processed: false, reason: "unknown_session" };
  const [collection] = await db.select().from(paymentCollection).where(eq(paymentCollection.id, session.paymentCollectionId));
  if (evt.type === "payment.failed") {
    await db.update(paymentSession).set({ status: "error" }).where(eq(paymentSession.id, session.id));
    return { processed: true };
  }
  if (evt.type === "payment.authorized" || evt.type === "payment.captured") {
    if ((collection == null ? void 0 : collection.cartId) && !collection.orderId) {
      try {
        await completeCart(deps, collection.cartId);
      } catch (err) {
        console.error(`[webhook:${providerId}] could not auto-complete cart ${collection.cartId}`, err instanceof Error ? err.message : err);
        return { processed: true, reason: "cart_not_completable" };
      }
    }
    if (evt.type === "payment.captured") await markCaptured(deps, session.id, (_a = evt.amount) != null ? _a : session.amount);
    return { processed: true };
  }
  if (evt.type === "payment.refunded") {
    const [pay] = await db.select().from(payment).where(eq(payment.paymentSessionId, session.id));
    if (pay == null ? void 0 : pay.orderId) await db.insert(orderEvent).values({ orderId: pay.orderId, type: "payment.refund_confirmed", message: `${providerId} confirmed a refund`, tone: "neutral" });
    return { processed: true };
  }
  return { processed: false };
}
async function markCaptured(deps, sessionId, amount) {
  await deps.withTx(async (tx) => {
    const [pay] = await tx.update(payment).set({ capturedAmount: amount, capturedAt: /* @__PURE__ */ new Date() }).where(and(eq(payment.paymentSessionId, sessionId), sql`${payment.capturedAmount} < ${amount}`)).returning();
    if (!(pay == null ? void 0 : pay.orderId)) return;
    await tx.update(paymentCollection).set({ capturedAmount: amount, status: "completed" }).where(eq(paymentCollection.id, pay.paymentCollectionId));
    await tx.update(order).set({ paymentStatus: "captured", paidTotal: amount }).where(eq(order.id, pay.orderId));
    await tx.insert(orderTransaction).values({ orderId: pay.orderId, paymentId: pay.id, kind: "capture", amount, currencyCode: pay.currencyCode, providerId: pay.providerId, reference: pay.providerReference });
    await tx.insert(orderEvent).values({ orderId: pay.orderId, type: "payment.captured", message: `Payment captured (${pay.providerId} webhook)`, tone: "ok" });
  });
}

export { handlePaymentWebhook as h };
//# sourceMappingURL=payment-webhooks.mjs.map
