import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { d as useTx, x as customer, c as conflict, w as customerGroupMember } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { b as customerInputSchema } from '../../../_/marketing.mjs';
import 'zod';
import '../../../_/crypto.mjs';
import 'node:crypto';
import '../../../_/roles.mjs';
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
import '../../../_/common.mjs';

const index_post = defineValidatedHandler({ body: customerInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const created = await useTx(async (tx) => {
    var _a, _b, _c;
    const [exists] = await tx.select({ id: customer.id }).from(customer).where(and(eq(customer.email, body.email), isNull(customer.deletedAt)));
    if (exists) throw conflict("A customer with this email already exists");
    const [row] = await tx.insert(customer).values({ email: body.email, firstName: (_a = body.firstName) != null ? _a : null, lastName: (_b = body.lastName) != null ? _b : null, phone: (_c = body.phone) != null ? _c : null }).returning({ id: customer.id });
    if (body.groupIds.length) await tx.insert(customerGroupMember).values(body.groupIds.map((groupId) => ({ customerId: row.id, groupId })));
    return row;
  });
  await audit(event, actor, "customer.created", "customer", created.id);
  return { customer: created };
});

export { index_post as default };
//# sourceMappingURL=index6.post.mjs.map
