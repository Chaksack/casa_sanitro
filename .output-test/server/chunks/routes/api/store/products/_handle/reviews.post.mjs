import { a as defineValidatedHandler } from '../../../../../_/api.mjs';
import { a as requirePublishableKey, g as getCustomer } from '../../../../../_/auth.mjs';
import { r as rateLimit } from '../../../../../_/rate-limit.mjs';
import { u as useDb, m as product, n as notFound, aQ as productReview } from '../../../../../nitro/nitro.mjs';
import { and, eq, isNull } from 'drizzle-orm';
import { z } from 'zod';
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

const reviews_post = defineValidatedHandler(
  {
    params: z.object({ handle: z.string().max(160) }),
    body: z.object({ authorName: z.string().trim().min(1).max(80), rating: z.number().int().min(1).max(5), title: z.string().trim().max(120).nullish(), body: z.string().trim().max(2e3).nullish() })
  },
  async (event, { params, body }) => {
    var _a, _b, _c;
    await requirePublishableKey(event);
    await rateLimit(event, "review-submit", 5, 3600);
    const [p] = await useDb().select({ id: product.id }).from(product).where(and(eq(product.handle, params.handle), isNull(product.deletedAt), eq(product.status, "published")));
    if (!p) throw notFound("Product");
    const customer = await getCustomer(event);
    await useDb().insert(productReview).values({ productId: p.id, customerId: (_a = customer == null ? void 0 : customer.id) != null ? _a : null, authorName: body.authorName, rating: body.rating, title: (_b = body.title) != null ? _b : null, body: (_c = body.body) != null ? _c : null });
    return { ok: true, status: "pending" };
  }
);

export { reviews_post as default };
//# sourceMappingURL=reviews.post.mjs.map
