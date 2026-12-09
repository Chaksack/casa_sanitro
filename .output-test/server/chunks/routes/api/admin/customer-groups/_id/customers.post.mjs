import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../../_/auth.mjs';
import { d as useTx, w as customerGroupMember } from '../../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../../_/audit.mjs';
import { and, eq, inArray } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../../_/common.mjs';
import { a as groupMembersSchema } from '../../../../../_/marketing.mjs';
import 'zod';
import '../../../../../_/crypto.mjs';
import 'node:crypto';
import '../../../../../_/roles.mjs';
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

const customers_post = defineValidatedHandler({ params: idParamSchema, body: groupMembersSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event);
  await useTx(async (tx) => {
    if (body.add.length) await tx.insert(customerGroupMember).values(body.add.map((customerId) => ({ customerId, groupId: params.id }))).onConflictDoNothing();
    if (body.remove.length) await tx.delete(customerGroupMember).where(and(eq(customerGroupMember.groupId, params.id), inArray(customerGroupMember.customerId, body.remove)));
  });
  await audit(event, actor, "customer_group.members_changed", "customer_group", params.id, { added: body.add.length, removed: body.remove.length });
  return { ok: true };
});

export { customers_post as default };
//# sourceMappingURL=customers.post.mjs.map
