import { a as apiError, F as getUserSession, G as clearUserSession, H as replaceUserSession, I as getHeader, u as useDb, s as salesChannel, f as apiKeySalesChannel, b as apiKey, x as customer, h as user, J as useRuntimeConfig, K as getCookie } from '../nitro/nitro.mjs';
import { s as sha256 } from './crypto.mjs';
import { eq, and, isNull } from 'drizzle-orm';
import { h as hasRole } from './roles.mjs';

const SECRET_KEY_ROLE = "admin";
function bearer(event) {
  const header = getHeader(event, "authorization");
  const m = header && /^Bearer\s+(\S+)$/i.exec(header);
  return m ? m[1] : null;
}
async function adminFromSecretKey(token) {
  const db = useDb();
  const [key] = await db.select({ id: apiKey.id }).from(apiKey).where(and(eq(apiKey.token, sha256(token)), eq(apiKey.type, "secret"), isNull(apiKey.revokedAt), isNull(apiKey.deletedAt)));
  if (!key) return null;
  await db.update(apiKey).set({ lastUsedAt: /* @__PURE__ */ new Date() }).where(eq(apiKey.id, key.id));
  return { type: "api_key", id: key.id, role: SECRET_KEY_ROLE };
}
async function readSession(event) {
  var _a;
  const name = (_a = useRuntimeConfig().session.name) != null ? _a : "nuxt-session";
  if (!getCookie(event, name)) return null;
  return getUserSession(event);
}
async function adminFromSession(event) {
  const session = await readSession(event);
  if (!session) return null;
  if (!session.admin) return null;
  const [row] = await useDb().select({ id: user.id, email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role }).from(user).where(and(eq(user.id, session.admin.id), isNull(user.deletedAt)));
  if (!row) return null;
  return { type: "user", id: row.id, email: row.email, name: fullName(row.firstName, row.lastName), role: row.role };
}
async function requireAdmin(event, minRole = "member") {
  var _a;
  let actor = event.context.admin;
  if (!actor) {
    const token = bearer(event);
    actor = (_a = token ? await adminFromSecretKey(token) : await adminFromSession(event)) != null ? _a : void 0;
    if (!actor) throw apiError(401, "unauthorized", "Sign in to continue");
    event.context.admin = actor;
  }
  if (!hasRole(actor.role, minRole)) {
    throw apiError(403, "forbidden", `This action needs the ${minRole} role`);
  }
  return actor;
}
async function getCustomer(event) {
  if (event.context.customer !== void 0) return event.context.customer;
  const session = await readSession(event);
  let actor = null;
  if (session == null ? void 0 : session.customer) {
    const [row] = await useDb().select({ id: customer.id, email: customer.email, firstName: customer.firstName, lastName: customer.lastName }).from(customer).where(and(eq(customer.id, session.customer.id), eq(customer.hasAccount, true), isNull(customer.deletedAt)));
    if (row) actor = { id: row.id, email: row.email, name: fullName(row.firstName, row.lastName) };
  }
  event.context.customer = actor;
  return actor;
}
async function requireCustomer(event) {
  const actor = await getCustomer(event);
  if (!actor) throw apiError(401, "unauthorized", "Sign in to continue");
  return actor;
}
async function requirePublishableKey(event) {
  if (event.context.publishable) return event.context.publishable;
  const token = getHeader(event, "x-publishable-api-key");
  if (!token) throw apiError(401, "publishable_key_required", "Missing x-publishable-api-key header");
  const rows = await useDb().select({ keyId: apiKey.id, salesChannelId: apiKeySalesChannel.salesChannelId, disabled: salesChannel.isDisabled }).from(apiKey).leftJoin(apiKeySalesChannel, eq(apiKeySalesChannel.apiKeyId, apiKey.id)).leftJoin(salesChannel, eq(salesChannel.id, apiKeySalesChannel.salesChannelId)).where(and(eq(apiKey.token, token), eq(apiKey.type, "publishable"), isNull(apiKey.revokedAt), isNull(apiKey.deletedAt)));
  if (!rows.length) throw apiError(401, "invalid_publishable_key", "Publishable API key is invalid or revoked");
  const scope = {
    keyId: rows[0].keyId,
    salesChannelIds: rows.filter((r) => r.salesChannelId && !r.disabled).map((r) => r.salesChannelId)
  };
  if (!scope.salesChannelIds.length) throw apiError(400, "no_sales_channel", "Publishable key has no enabled sales channel");
  event.context.publishable = scope;
  return scope;
}
function fullName(first, last) {
  const n = [first, last].filter(Boolean).join(" ").trim();
  return n || null;
}
async function setSessionActor(event, key, value) {
  const current = await getUserSession(event);
  const next = { admin: current.admin, customer: current.customer, [key]: value != null ? value : void 0 };
  if (!next.admin && !next.customer) {
    await clearUserSession(event);
    return;
  }
  await replaceUserSession(event, { admin: next.admin, customer: next.customer, loggedInAt: Date.now() });
}

export { requirePublishableKey as a, requireCustomer as b, fullName as f, getCustomer as g, requireAdmin as r, setSessionActor as s };
//# sourceMappingURL=auth.mjs.map
