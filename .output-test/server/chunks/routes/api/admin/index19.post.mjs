import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, as as shippingProfile } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { c as shippingProfileInputSchema } from '../../../_/fulfillment.mjs';
import 'zod';
import '../../../_/crypto.mjs';
import 'node:crypto';
import 'drizzle-orm';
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

const index_post = defineValidatedHandler({ body: shippingProfileInputSchema }, async (event, { body }) => {
  const actor = await requireAdmin(event, "admin");
  const [row] = await useDb().insert(shippingProfile).values(body).returning();
  await audit(event, actor, "shipping_profile.created", "shipping_profile", row.id);
  return { profile: row };
});

export { index_post as default };
//# sourceMappingURL=index19.post.mjs.map
