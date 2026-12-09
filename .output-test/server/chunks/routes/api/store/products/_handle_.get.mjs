import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { a as storeScope } from '../../../../_/store2.mjs';
import { u as useDb } from '../../../../nitro/nitro.mjs';
import { z } from 'zod';
import { r as regionQuerySchema } from '../../../../_/store.mjs';
import { g as getStoreProduct } from '../../../../_/storefront.mjs';
import '../../../../_/auth.mjs';
import '../../../../_/crypto.mjs';
import 'node:crypto';
import 'drizzle-orm';
import '../../../../_/roles.mjs';
import '../../../../_/cart.mjs';
import '../../../../_/totals.mjs';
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

const _handle__get = defineValidatedHandler({ params: z.object({ handle: z.string().min(1).max(160) }), query: regionQuerySchema }, async (event, { params, query }) => {
  const scope = await storeScope(event, query.regionId);
  return { product: await getStoreProduct(useDb(), scope, params.handle) };
});

export { _handle__get as default };
//# sourceMappingURL=_handle_.get.mjs.map
