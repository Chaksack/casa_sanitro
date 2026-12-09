import { a as defineValidatedHandler } from '../../../_/api.mjs';
import { r as requireAdmin } from '../../../_/auth.mjs';
import { u as useDb, ax as giftCard, c as conflict } from '../../../nitro/nitro.mjs';
import { a as audit } from '../../../_/audit.mjs';
import { randomBytes } from 'node:crypto';
import { f as giftCardInputSchema } from '../../../_/marketing.mjs';
import 'zod';
import '../../../_/crypto.mjs';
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

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function generateCode() {
  const bytes = randomBytes(12);
  const chars = [...bytes].map((b) => ALPHABET[b % ALPHABET.length]);
  return `KOLA-${chars.slice(0, 4).join("")}-${chars.slice(4, 8).join("")}-${chars.slice(8, 12).join("")}`;
}
const index_post = defineValidatedHandler({ body: giftCardInputSchema }, async (event, { body }) => {
  var _a, _b, _c;
  const actor = await requireAdmin(event, "admin");
  const code = (_a = body.code) != null ? _a : generateCode();
  const [row] = await useDb().insert(giftCard).values({ code, value: body.value, balance: body.value, currencyCode: body.currencyCode, regionId: (_b = body.regionId) != null ? _b : null, endsAt: (_c = body.endsAt) != null ? _c : null }).onConflictDoNothing().returning();
  if (!row) throw conflict("That code is already in use");
  await audit(event, actor, "gift_card.created", "gift_card", row.id, { value: body.value, currencyCode: body.currencyCode });
  return { giftCard: row };
});

export { index_post as default };
//# sourceMappingURL=index8.post.mjs.map
