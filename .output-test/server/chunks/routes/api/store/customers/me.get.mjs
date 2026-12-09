import { d as defineApiHandler } from '../../../../_/api.mjs';
import { a as requirePublishableKey, b as requireCustomer } from '../../../../_/auth.mjs';
import { u as useDb, x as customer, P as customerAddress } from '../../../../nitro/nitro.mjs';
import { eq, asc } from 'drizzle-orm';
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

const me_get = defineApiHandler(async (event) => {
  await requirePublishableKey(event);
  const actor = await requireCustomer(event);
  const db = useDb();
  const [row] = await db.select({ id: customer.id, email: customer.email, firstName: customer.firstName, lastName: customer.lastName, phone: customer.phone, createdAt: customer.createdAt }).from(customer).where(eq(customer.id, actor.id));
  const addresses = await db.select().from(customerAddress).where(eq(customerAddress.customerId, actor.id)).orderBy(asc(customerAddress.createdAt));
  return { customer: { ...row, addresses: addresses.filter((a) => !a.deletedAt) } };
});

export { me_get as default };
//# sourceMappingURL=me.get.mjs.map
