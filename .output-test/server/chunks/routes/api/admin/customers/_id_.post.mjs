import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { d as useTx, u as useDb, x as customer, c as conflict, n as notFound, w as customerGroupMember } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { and, eq, ne, isNull } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { b as customerInputSchema } from '../../../../_/marketing.mjs';
import { g as getCustomerDetail } from '../../../../_/customer-admin.mjs';
import 'zod';
import '../../../../_/crypto.mjs';
import 'node:crypto';
import '../../../../_/roles.mjs';
import 'unhead/server';
import 'vue';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'nostics';
import 'uint8array-extras';
import '@neondatabase/serverless';
import 'drizzle-orm/neon-http';
import 'drizzle-orm/neon-serverless';
import 'drizzle-orm/node-postgres';
import 'pg';
import 'ws';
import 'drizzle-orm/pg-core';
import 'ulid';
import 'resend';
import 'node:url';
import 'ipx';

const _id__post = defineValidatedHandler({ params: idParamSchema, body: customerInputSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  await useTx(async (tx) => {
    var _a, _b, _c;
    const [clash] = await tx.select({ id: customer.id }).from(customer).where(and(eq(customer.email, body.email), eq(customer.hasAccount, true), ne(customer.id, params.id), isNull(customer.deletedAt)));
    if (clash) throw conflict("Another account uses this email");
    const [row] = await tx.update(customer).set({ email: body.email, firstName: (_a = body.firstName) != null ? _a : null, lastName: (_b = body.lastName) != null ? _b : null, phone: (_c = body.phone) != null ? _c : null }).where(and(eq(customer.id, params.id), isNull(customer.deletedAt))).returning({ id: customer.id });
    if (!row) throw notFound("Customer");
    await tx.delete(customerGroupMember).where(eq(customerGroupMember.customerId, params.id));
    if (body.groupIds.length) await tx.insert(customerGroupMember).values([...new Set(body.groupIds)].map((groupId) => ({ customerId: params.id, groupId })));
  });
  await audit(event, actor, "customer.updated", "customer", params.id);
  return { customer: await getCustomerDetail(useDb(), params.id) };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
