import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { s as storeCurrencies } from '../../../../_/currencies.mjs';
import { ay as useServerConfig, az as withTx, u as useDb } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { z } from 'zod';
import { i as importProductGroup } from '../../../../_/csv-io.mjs';
import '../../../../_/crypto.mjs';
import 'node:crypto';
import 'drizzle-orm';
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
import '../../../../_/catalog.mjs';
import '../../../../_/product.mjs';

const schema = z.object({
  products: z.array(z.array(z.record(z.string(), z.string().max(2e4))).min(1).max(200)).min(1).max(50),
  dryRun: z.boolean().default(false)
});
const products_post = defineValidatedHandler({ body: schema }, async (event, { body }) => {
  const actor = await requireAdmin(event);
  const currencies = await storeCurrencies();
  const url = useServerConfig().databaseUrl;
  const results = [];
  for (const rows of body.products) results.push(await importProductGroup(useDb(), (fn) => withTx(url, fn), rows, currencies, body.dryRun));
  if (!body.dryRun) await audit(event, actor, "import.products", "product", null, { created: results.filter((r) => r.action === "created").length, updated: results.filter((r) => r.action === "updated").length, errors: results.filter((r) => r.action === "error").length });
  return { results };
});

export { products_post as default };
//# sourceMappingURL=products.post.mjs.map
