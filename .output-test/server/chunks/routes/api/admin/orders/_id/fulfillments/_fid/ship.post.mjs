import { a as defineValidatedHandler } from '../../../../../../../_/api.mjs';
import { r as runOrderAction, s as shipFulfillment } from '../../../../../../../_/order-actions.mjs';
import { z } from 'zod';
import { s as shipSchema } from '../../../../../../../_/order.mjs';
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

const ship_post = defineValidatedHandler(
  { params: z.object({ id: z.string(), fid: z.string() }), body: shipSchema },
  async (event, { params, body }) => runOrderAction(event, params.id, "ship", "member", (deps) => shipFulfillment(deps, params.id, params.fid, body.tracking.map((x) => ({ number: x.number, carrier: x.carrier, url: x.url || null }))))
);

export { ship_post as default };
//# sourceMappingURL=ship.post.mjs.map
