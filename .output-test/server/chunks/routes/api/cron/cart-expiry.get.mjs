import { d as defineApiHandler } from '../../../_/api.mjs';
import { r as runCronJob } from '../../../_/cron.mjs';
import { u as useDb } from '../../../nitro/nitro.mjs';
import { e as expireCarts, r as releaseStaleReservations } from '../../../_/maintenance.mjs';
import 'zod';
import '../../../_/crypto.mjs';
import 'node:crypto';
import '../../../_/audit.mjs';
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
import 'drizzle-orm';
import 'resend';
import 'node:url';
import 'ipx';
import '../../../_/inventory.mjs';

const cartExpiry_get = defineApiHandler(
  (event) => runCronJob(event, "cart-expiry", async () => {
    const carts = await expireCarts(useDb());
    const reservations = await releaseStaleReservations(useDb());
    return { ...carts, ...reservations };
  })
);

export { cartExpiry_get as default };
//# sourceMappingURL=cart-expiry.get.mjs.map
