import { a as defineValidatedHandler } from '../../../../../../../_/api.mjs';
import { r as runOrderAction, d as confirmEdit } from '../../../../../../../_/order-actions.mjs';
import { z } from 'zod';
import '../../../../../../../nitro/nitro.mjs';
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
import 'node:crypto';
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
import 'drizzle-orm';
import 'resend';
import 'node:url';
import 'ipx';
import '../../../../../../../_/auth.mjs';
import '../../../../../../../_/crypto.mjs';
import '../../../../../../../_/roles.mjs';
import '../../../../../../../_/payments.mjs';
import 'stripe';
import '../../../../../../../_/audit.mjs';
import '../../../../../../../_/order-admin.mjs';
import '../../../../../../../_/inventory.mjs';
import '../../../../../../../_/totals.mjs';

const confirm_post = defineValidatedHandler(
  { params: z.object({ id: z.string(), cid: z.string() }) },
  async (event, { params }) => runOrderAction(event, params.id, "edit_confirm", "admin", (deps) => confirmEdit(deps, params.id, params.cid))
);

export { confirm_post as default };
//# sourceMappingURL=confirm.post.mjs.map
