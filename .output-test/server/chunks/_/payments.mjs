import { e as badRequest, aO as paymentCredential, a as apiError, J as useRuntimeConfig, ay as useServerConfig, u as useDb } from '../nitro/nitro.mjs';
import { createHmac, timingSafeEqual, hkdfSync, randomBytes, createCipheriv, createDecipheriv } from 'node:crypto';
import Stripe from 'stripe';
import { and, eq, inArray } from 'drizzle-orm';

function manualProvider() {
  return {
    id: "manual",
    async initiate() {
      return { status: "pending", data: {} };
    },
    async authorize() {
      return { status: "authorized", data: { method: "cash_on_delivery" } };
    },
    async capture(data) {
      return { status: "captured", data };
    },
    async refund() {
      return { reference: null };
    },
    async cancel() {
    }
  };
}

var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, key + "" , value);
class PaymentProviderError extends Error {
  constructor(provider, message) {
    super(message);
    __publicField(this, "provider", provider);
  }
}

const API = "https://api.paystack.co";
function paystackProvider(secretKey, opts = {}) {
  var _a, _b;
  const id = (_a = opts.id) != null ? _a : "paystack";
  const doFetch = (_b = opts.fetch) != null ? _b : fetch;
  async function call(path, init = {}) {
    var _a2;
    const res = await doFetch(`${API}${path}`, {
      ...init,
      headers: { authorization: `Bearer ${secretKey}`, "content-type": "application/json", ...(_a2 = init.headers) != null ? _a2 : {} }
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.status) throw new PaymentProviderError(id, body.message || `Paystack request failed (${res.status})`);
    return body.data;
  }
  async function verify(reference) {
    const tx = await call(`/transaction/verify/${encodeURIComponent(reference)}`);
    const status = tx.status === "success" ? "captured" : tx.status === "failed" || tx.status === "abandoned" ? "error" : "requires_action";
    return { status, reference: tx.reference, data: { reference: tx.reference, transactionId: tx.id, channel: tx.channel, amount: tx.amount } };
  }
  return {
    id,
    async initiate(input) {
      const data = await call("/transaction/initialize", {
        method: "POST",
        body: JSON.stringify({
          email: input.email,
          amount: input.amount,
          currency: input.currencyCode,
          reference: input.reference,
          channels: opts.channels,
          metadata: input.metadata
        })
      });
      return { status: "pending", reference: data.reference, data: { accessCode: data.access_code, reference: data.reference, authorizationUrl: data.authorization_url } };
    },
    async authorize(data) {
      return verify(String(data.reference));
    },
    async capture(data) {
      return { status: "captured", data };
    },
    async refund(data, amount) {
      const r = await call("/refund", { method: "POST", body: JSON.stringify({ transaction: data.reference, amount }) });
      return { reference: String(r.id) };
    },
    async cancel() {
    },
    async parseWebhook(rawBody, headers) {
      var _a2, _b2, _c;
      const signature = (_a2 = headers["x-paystack-signature"]) != null ? _a2 : "";
      const expected = createHmac("sha512", secretKey).update(rawBody).digest("hex");
      if (!signature || signature.length !== expected.length || !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
      const event = JSON.parse(rawBody);
      const ref = (_c = event.data.reference) != null ? _c : (_b2 = event.data.transaction) == null ? void 0 : _b2.reference;
      const type = event.event === "charge.success" ? "payment.captured" : event.event === "charge.failed" ? "payment.failed" : event.event === "refund.processed" ? "payment.refunded" : "ignored";
      return { id: `${event.event}:${event.data.id}`, type, sessionId: ref, providerReference: ref, amount: event.data.amount };
    }
  };
}
async function checkPaystackKey(secretKey, doFetch = fetch) {
  var _a;
  try {
    const res = await doFetch(`${API}/balance`, { headers: { authorization: `Bearer ${secretKey}` }, signal: AbortSignal.timeout(1e4) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok || !body.status) return { ok: false, detail: body.message || `Paystack request failed (${res.status})` };
    const currencies = [...new Set(((_a = body.data) != null ? _a : []).map((b) => b.currency))];
    return { ok: true, livemode: secretKey.startsWith("sk_live_"), detail: currencies.length ? `Connected \xB7 balance in ${currencies.join(", ")}` : "Connected" };
  } catch (err) {
    return { ok: false, detail: err instanceof Error ? err.message : "Paystack request failed" };
  }
}

function stripeProvider(secretKey, webhookSecret) {
  const stripe = new Stripe(secretKey);
  const map = (pi) => ({
    status: pi.status === "requires_capture" ? "authorized" : pi.status === "succeeded" ? "captured" : pi.status === "canceled" ? "canceled" : pi.status === "processing" ? "pending" : "requires_action",
    reference: pi.id,
    data: { paymentIntentId: pi.id, clientSecret: pi.client_secret, amountCapturable: pi.amount_capturable }
  });
  const wrap = async (fn) => {
    try {
      return await fn();
    } catch (err) {
      throw new PaymentProviderError("stripe", err instanceof Error ? err.message : "Stripe request failed");
    }
  };
  return {
    id: "stripe",
    async initiate(input) {
      const pi = await wrap(
        () => stripe.paymentIntents.create(
          {
            amount: input.amount,
            currency: input.currencyCode.toLowerCase(),
            capture_method: "manual",
            receipt_email: input.email,
            automatic_payment_methods: { enabled: true },
            metadata: { ...input.metadata, session_id: input.reference }
          },
          { idempotencyKey: `kola-${input.reference}-${input.amount}` }
        )
      );
      return map(pi);
    },
    async authorize(data) {
      return map(await wrap(() => stripe.paymentIntents.retrieve(String(data.paymentIntentId))));
    },
    async capture(data, amount) {
      return map(await wrap(() => stripe.paymentIntents.capture(String(data.paymentIntentId), { amount_to_capture: amount })));
    },
    async refund(data, amount) {
      const r = await wrap(() => stripe.refunds.create({ payment_intent: String(data.paymentIntentId), amount }));
      return { reference: r.id };
    },
    async cancel(data) {
      await wrap(() => stripe.paymentIntents.cancel(String(data.paymentIntentId)));
    },
    async parseWebhook(rawBody, headers) {
      var _a, _b, _c;
      if (!webhookSecret) return null;
      let event;
      try {
        event = stripe.webhooks.constructEvent(rawBody, (_a = headers["stripe-signature"]) != null ? _a : "", webhookSecret);
      } catch {
        return null;
      }
      if (event.type.startsWith("payment_intent.")) {
        const pi = event.data.object;
        const type = event.type === "payment_intent.amount_capturable_updated" ? "payment.authorized" : event.type === "payment_intent.succeeded" ? "payment.captured" : event.type === "payment_intent.payment_failed" ? "payment.failed" : "ignored";
        return { id: event.id, type, sessionId: (_b = pi.metadata) == null ? void 0 : _b.session_id, providerReference: pi.id, amount: pi.amount };
      }
      if (event.type === "charge.refunded") {
        const ch = event.data.object;
        return { id: event.id, type: "payment.refunded", providerReference: typeof ch.payment_intent === "string" ? ch.payment_intent : (_c = ch.payment_intent) == null ? void 0 : _c.id, amount: ch.amount_refunded };
      }
      return { id: event.id, type: "ignored" };
    }
  };
}
async function checkStripeKey(secretKey) {
  try {
    const balance = await new Stripe(secretKey, { timeout: 1e4, maxNetworkRetries: 0 }).balance.retrieve();
    const currencies = [...new Set(balance.available.map((b) => b.currency.toUpperCase()))];
    return { ok: true, livemode: balance.livemode, detail: currencies.length ? `Connected \xB7 balance in ${currencies.join(", ")}` : "Connected" };
  } catch (err) {
    return { ok: false, detail: err instanceof Error ? err.message : "Stripe request failed" };
  }
}

const CREDENTIAL_PROVIDERS = {
  stripe: {
    label: "Stripe",
    providerIds: ["stripe"],
    webhookPath: "/api/webhooks/stripe",
    webhookEvents: ["payment_intent.amount_capturable_updated", "payment_intent.succeeded", "payment_intent.payment_failed", "charge.refunded"],
    fields: {
      secretKey: {
        label: "Secret key",
        env: "STRIPE_SECRET_KEY",
        secret: true,
        required: true,
        pattern: /^(sk|rk)_(test|live)_[A-Za-z0-9]{8,}$/,
        placeholder: "sk_live_\u2026",
        help: "Developers \u203A API keys. A restricted key (rk_) works if it can write PaymentIntents and Refunds."
      },
      publishableKey: {
        label: "Publishable key",
        env: "STRIPE_PUBLISHABLE_KEY",
        secret: false,
        required: true,
        pattern: /^pk_(test|live)_[A-Za-z0-9]{8,}$/,
        placeholder: "pk_live_\u2026",
        help: "Used by the checkout page to show the card form."
      },
      webhookSecret: {
        label: "Webhook signing secret",
        env: "STRIPE_WEBHOOK_SECRET",
        secret: true,
        required: false,
        pattern: /^whsec_[A-Za-z0-9]{8,}$/,
        placeholder: "whsec_\u2026",
        help: "Shown after you add the webhook endpoint below. Without it, Stripe webhooks are rejected."
      }
    }
  },
  paystack: {
    label: "Paystack",
    providerIds: ["paystack", "paystack-momo"],
    webhookPath: "/api/webhooks/paystack",
    webhookEvents: ["charge.success", "charge.failed", "refund.processed"],
    fields: {
      secretKey: {
        label: "Secret key",
        env: "PAYSTACK_SECRET_KEY",
        secret: true,
        required: true,
        pattern: /^sk_(test|live)_[A-Za-z0-9]{8,}$/,
        placeholder: "sk_live_\u2026",
        help: "Settings \u203A API Keys & Webhooks. It also verifies webhook signatures, so no separate webhook secret is needed."
      }
    }
  }
};
const CREDENTIAL_PROVIDER_IDS = Object.keys(CREDENTIAL_PROVIDERS);
function keyMode(value) {
  var _a;
  const m = /^[a-z]+_(test|live)_/.exec(value != null ? value : "");
  return (_a = m == null ? void 0 : m[1]) != null ? _a : null;
}
function credentialHint(value, secret) {
  var _a, _b;
  const prefix = (_b = (_a = /^[a-z]+_(?:(?:test|live)_)?/.exec(value)) == null ? void 0 : _a[0]) != null ? _b : "";
  const tail = value.slice(secret ? -4 : -8);
  return `${prefix}\u2026${tail}`;
}

const VERSION = "v1";
function deriveSecretKey(serverSecret, purpose) {
  if (!serverSecret) throw new Error("A server secret is required to encrypt stored credentials");
  return Buffer.from(hkdfSync("sha256", serverSecret, "kola", purpose, 32));
}
function sealSecret(key, plaintext, aad) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  cipher.setAAD(Buffer.from(aad));
  const ct = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  return [VERSION, iv.toString("base64url"), cipher.getAuthTag().toString("base64url"), ct.toString("base64url")].join(".");
}
function openSecret(key, sealed, aad) {
  const [version, iv, tag, ct] = sealed.split(".");
  if (version !== VERSION || !iv || !tag || ct === void 0) return null;
  try {
    const decipher = createDecipheriv("aes-256-gcm", key, Buffer.from(iv, "base64url"));
    decipher.setAAD(Buffer.from(aad));
    decipher.setAuthTag(Buffer.from(tag, "base64url"));
    return Buffer.concat([decipher.update(Buffer.from(ct, "base64url")), decipher.final()]).toString("utf8");
  } catch {
    return null;
  }
}

const aad = (provider, field) => `payment_credential:${provider}:${field}`;
function fields(provider) {
  return Object.entries(CREDENTIAL_PROVIDERS[provider].fields);
}
function mergeCredentials(rows, env, open) {
  var _a;
  const out = {};
  for (const provider of CREDENTIAL_PROVIDER_IDS) {
    out[provider] = {};
    for (const [name, def] of fields(provider)) {
      const fromEnv = (_a = env[def.env]) == null ? void 0 : _a.trim();
      if (fromEnv) {
        out[provider][name] = { value: fromEnv, source: "env", hint: credentialHint(fromEnv, def.secret), unreadable: false, updatedAt: null };
        continue;
      }
      const row = rows.find((r) => r.provider === provider && r.field === name);
      if (!row) {
        out[provider][name] = { value: "", source: null, hint: null, unreadable: false, updatedAt: null };
        continue;
      }
      const value = open(row);
      out[provider][name] = { value: value != null ? value : "", source: "saved", hint: row.hint, unreadable: value === null, updatedAt: row.updatedAt };
    }
  }
  return out;
}
async function loadCredentials(ctx) {
  const allFromEnv = CREDENTIAL_PROVIDER_IDS.every((p) => fields(p).every(([, def]) => {
    var _a;
    return (_a = ctx.env[def.env]) == null ? void 0 : _a.trim();
  }));
  const rows = allFromEnv ? [] : await ctx.db.select().from(paymentCredential);
  return mergeCredentials(rows, ctx.env, (row) => ctx.key ? openSecret(ctx.key, row.ciphertext, aad(row.provider, row.field)) : null);
}
function isProviderConfigured(creds, providerId) {
  if (providerId === "manual") return true;
  const provider = CREDENTIAL_PROVIDER_IDS.find((p) => CREDENTIAL_PROVIDERS[p].providerIds.includes(providerId));
  if (!provider) return false;
  return fields(provider).every(([name, def]) => {
    var _a;
    return !def.required || Boolean((_a = creds[provider][name]) == null ? void 0 : _a.value);
  });
}
async function saveCredentials(ctx, provider, updates, actorId) {
  var _a;
  const defs = CREDENTIAL_PROVIDERS[provider].fields;
  const errors = [];
  const upserts = [];
  const removals = [];
  for (const [field, raw] of Object.entries(updates)) {
    if (raw === void 0) continue;
    const def = defs[field];
    if (!def) {
      errors.push({ path: field, message: "Unknown field" });
      continue;
    }
    if ((_a = ctx.env[def.env]) == null ? void 0 : _a.trim()) {
      errors.push({ path: field, message: `Set by the ${def.env} environment variable. Change it there.` });
      continue;
    }
    const value = (raw != null ? raw : "").trim();
    if (!value) removals.push(field);
    else if (!def.pattern.test(value)) errors.push({ path: field, message: `Doesn't look like a ${CREDENTIAL_PROVIDERS[provider].label} ${def.label.toLowerCase()} (${def.placeholder})` });
    else upserts.push({ field, value, def });
  }
  if (errors.length) throw badRequest("Check the highlighted keys", errors);
  const now = /* @__PURE__ */ new Date();
  for (const { field, value, def } of upserts) {
    const row = { provider, field, ciphertext: sealSecret(ctx.key, value, aad(provider, field)), hint: credentialHint(value, def.secret), updatedById: actorId, updatedAt: now };
    await ctx.db.insert(paymentCredential).values(row).onConflictDoUpdate({ target: [paymentCredential.provider, paymentCredential.field], set: { ciphertext: row.ciphertext, hint: row.hint, updatedById: actorId, updatedAt: now } });
  }
  if (removals.length) await ctx.db.delete(paymentCredential).where(and(eq(paymentCredential.provider, provider), inArray(paymentCredential.field, removals)));
  return { saved: upserts.map((u) => u.field), removed: removals };
}

let cachedKey = null;
function paymentCredentialKey() {
  var _a;
  const secret = String((_a = useRuntimeConfig().appSecret) != null ? _a : "");
  if (!secret) return null;
  if ((cachedKey == null ? void 0 : cachedKey.secret) !== secret) cachedKey = { secret, key: deriveSecretKey(secret, "payment-credentials:v1") };
  return cachedKey.key;
}
function paymentCredentialContext() {
  const cfg = useServerConfig();
  return {
    db: useDb(),
    key: paymentCredentialKey(),
    env: {
      STRIPE_SECRET_KEY: cfg.stripeSecretKey,
      STRIPE_PUBLISHABLE_KEY: cfg.stripePublishableKey,
      STRIPE_WEBHOOK_SECRET: cfg.stripeWebhookSecret,
      PAYSTACK_SECRET_KEY: cfg.paystackSecretKey
    }
  };
}
function usePaymentCredentials() {
  return loadCredentials(paymentCredentialContext());
}
async function useConfiguredProviders() {
  const creds = await usePaymentCredentials();
  return (id) => isProviderConfigured(creds, id);
}
async function usePaymentProvider(id) {
  if (id === "manual") return manualProvider();
  const creds = await usePaymentCredentials();
  switch (id) {
    case "paystack":
    case "paystack-momo": {
      const key = creds.paystack.secretKey.value;
      if (!key) break;
      return paystackProvider(key, { id, channels: id === "paystack-momo" ? ["mobile_money"] : ["card", "bank", "mobile_money"] });
    }
    case "stripe": {
      const key = creds.stripe.secretKey.value;
      if (!key) break;
      return stripeProvider(key, creds.stripe.webhookSecret.value || void 0);
    }
  }
  throw apiError(400, "payment_provider_unavailable", `Payment provider "${id}" is not available`);
}

export { CREDENTIAL_PROVIDER_IDS as C, PaymentProviderError as P, useConfiguredProviders as a, paymentCredentialContext as b, usePaymentCredentials as c, checkStripeKey as d, checkPaystackKey as e, CREDENTIAL_PROVIDERS as f, isProviderConfigured as i, keyMode as k, paymentCredentialKey as p, saveCredentials as s, usePaymentProvider as u };
//# sourceMappingURL=payments.mjs.map
