import { and, eq, isNull, desc, sql, or, ilike, asc, count, inArray } from 'drizzle-orm';
import { x as customer, n as notFound, P as customerAddress, t as customerGroup, w as customerGroupMember, Q as order } from '../nitro/nitro.mjs';

const spentIn = (currency) => sql`coalesce((select sum(o.total - o.refunded_total) from ${order} o where o.customer_id = "customer"."id" and o.status <> 'canceled' and o.is_draft = false and o.deleted_at is null and o.currency_code = ${currency}), 0)::int`;
const orderCount = sql`(select count(*) from ${order} o where o.customer_id = "customer"."id" and o.is_draft = false and o.deleted_at is null)::int`;
async function listCustomers(db, q, currency) {
  var _a;
  const f = [isNull(customer.deletedAt)];
  if (q.q) {
    const like = `%${q.q}%`;
    f.push(or(ilike(customer.email, like), ilike(sql`coalesce(${customer.firstName}, '') || ' ' || coalesce(${customer.lastName}, '')`, like), ilike(customer.phone, like)));
  }
  if (q.hasAccount) f.push(eq(customer.hasAccount, q.hasAccount === "true"));
  if (q.groupId) f.push(sql`exists (select 1 from ${customerGroupMember} m where m.customer_id = "customer"."id" and m.group_id = ${q.groupId})`);
  const where = and(...f);
  const spent = spentIn(currency);
  const order = { newest: [desc(customer.createdAt)], oldest: [asc(customer.createdAt)], name: [asc(customer.firstName), asc(customer.lastName)], spent: [sql`${spent} desc`] }[q.order];
  const [rows, [total]] = await Promise.all([
    db.select({ id: customer.id, email: customer.email, firstName: customer.firstName, lastName: customer.lastName, phone: customer.phone, hasAccount: customer.hasAccount, createdAt: customer.createdAt, orderCount, spent }).from(customer).where(where).orderBy(...order).limit(q.limit).offset(q.offset),
    db.select({ value: count() }).from(customer).where(where)
  ]);
  const ids = rows.map((r) => r.id);
  const groups = ids.length ? await db.select({ customerId: customerGroupMember.customerId, id: customerGroup.id, name: customerGroup.name }).from(customerGroupMember).innerJoin(customerGroup, eq(customerGroup.id, customerGroupMember.groupId)).where(inArray(customerGroupMember.customerId, ids)) : [];
  return { data: rows.map((r) => ({ ...r, currencyCode: currency, groups: groups.filter((g) => g.customerId === r.id).map(({ id, name }) => ({ id, name })) })), count: (_a = total == null ? void 0 : total.value) != null ? _a : 0 };
}
async function getCustomerDetail(db, id) {
  const [c] = await db.select().from(customer).where(and(eq(customer.id, id), isNull(customer.deletedAt)));
  if (!c) throw notFound("Customer");
  const [addresses, groups, orders, totals] = await Promise.all([
    db.select().from(customerAddress).where(and(eq(customerAddress.customerId, id), isNull(customerAddress.deletedAt))),
    db.select({ id: customerGroup.id, name: customerGroup.name }).from(customerGroupMember).innerJoin(customerGroup, eq(customerGroup.id, customerGroupMember.groupId)).where(eq(customerGroupMember.customerId, id)),
    db.select({ id: order.id, displayId: order.displayId, createdAt: order.createdAt, paymentStatus: order.paymentStatus, fulfillmentStatus: order.fulfillmentStatus, total: order.total, currencyCode: order.currencyCode, status: order.status }).from(order).where(and(eq(order.customerId, id), eq(order.isDraft, false), isNull(order.deletedAt))).orderBy(desc(order.createdAt)).limit(50),
    db.select({ currencyCode: order.currencyCode, spent: sql`sum(${order.total} - ${order.refundedTotal})::int`, orders: sql`count(*)::int` }).from(order).where(and(eq(order.customerId, id), eq(order.isDraft, false), isNull(order.deletedAt), sql`${order.status} <> 'canceled'`)).groupBy(order.currencyCode)
  ]);
  const { passwordHash: _p, ...safe } = c;
  return { ...safe, addresses, groups, orders, totals };
}

export { getCustomerDetail as g, listCustomers as l };
//# sourceMappingURL=customer-admin.mjs.map
