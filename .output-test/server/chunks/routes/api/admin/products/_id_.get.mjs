import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb } from '../../../../nitro/nitro.mjs';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { g as getProductDetail } from '../../../../_/product.mjs';
import 'zod';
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

const _id__get = defineValidatedHandler({ params: idParamSchema }, async (event, { params }) => {
  await requireAdmin(event);
  return { product: await getProductDetail(useDb(), params.id) };
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
