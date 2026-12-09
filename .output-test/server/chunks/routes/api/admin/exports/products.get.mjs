import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb } from '../../../../nitro/nitro.mjs';
import { s as storeCurrencies } from '../../../../_/currencies.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { z } from 'zod';
import { a as exportProductsChunk } from '../../../../_/csv-io.mjs';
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

const products_get = defineValidatedHandler({ query: z.object({ offset: z.coerce.number().int().min(0).default(0), limit: z.coerce.number().int().min(1).max(500).default(200) }) }, async (event, { query }) => {
  const actor = await requireAdmin(event);
  const result = await exportProductsChunk(useDb(), query.offset, query.limit, await storeCurrencies());
  if (query.offset === 0) await audit(event, actor, "export.products", "product", null, { total: result.total });
  return result;
});

export { products_get as default };
//# sourceMappingURL=products.get.mjs.map
