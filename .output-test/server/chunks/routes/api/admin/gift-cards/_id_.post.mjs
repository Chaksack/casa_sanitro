import { a as defineValidatedHandler } from '../../../../_/api.mjs';
import { r as requireAdmin } from '../../../../_/auth.mjs';
import { u as useDb, ax as giftCard, n as notFound, e as badRequest } from '../../../../nitro/nitro.mjs';
import { a as audit } from '../../../../_/audit.mjs';
import { eq } from 'drizzle-orm';
import { i as idParamSchema } from '../../../../_/common.mjs';
import { e as giftCardUpdateSchema } from '../../../../_/marketing.mjs';
import 'zod';
import '../../../../_/crypto.mjs';
import 'node:crypto';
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

const _id__post = defineValidatedHandler({ params: idParamSchema, body: giftCardUpdateSchema }, async (event, { params, body }) => {
  const actor = await requireAdmin(event, "admin");
  const [current] = await useDb().select().from(giftCard).where(eq(giftCard.id, params.id));
  if (!current) throw notFound("Gift card");
  if (body.balance !== void 0 && body.balance > current.value) throw badRequest("Balance can\u2019t exceed the card\u2019s value");
  const [row] = await useDb().update(giftCard).set({ isDisabled: body.isDisabled, balance: body.balance, endsAt: body.endsAt === void 0 ? void 0 : body.endsAt }).where(eq(giftCard.id, params.id)).returning();
  await audit(event, actor, "gift_card.updated", "gift_card", params.id, { isDisabled: body.isDisabled, balance: body.balance });
  return { giftCard: { ...row, code: void 0, codeLast4: row.code.slice(-4) } };
});

export { _id__post as default };
//# sourceMappingURL=_id_.post.mjs.map
