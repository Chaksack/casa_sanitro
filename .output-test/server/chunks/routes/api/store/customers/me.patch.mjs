import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { a as requirePublishableKey, b as requireCustomer, s as setSessionActor, f as fullName } from '../../../../_/auth.mjs';
import { u as useDb, x as customer } from '../../../../nitro/nitro.mjs';
import { eq } from 'drizzle-orm';
import { f as customerUpdateSchema } from '../../../../_/auth2.mjs';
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
import '../../../../_/common.mjs';

const me_patch = defineValidatedHandler({ body: customerUpdateSchema }, async (event, { body }) => {
  await requirePublishableKey(event);
  const actor = await requireCustomer(event);
  const [row] = await useDb().update(customer).set(body).where(eq(customer.id, actor.id)).returning({ id: customer.id, email: customer.email, firstName: customer.firstName, lastName: customer.lastName, phone: customer.phone });
  await setSessionActor(event, "customer", { id: row.id, email: row.email, name: fullName(row.firstName, row.lastName) });
  return { customer: row };
});

export { me_patch as default };
//# sourceMappingURL=me.patch.mjs.map
