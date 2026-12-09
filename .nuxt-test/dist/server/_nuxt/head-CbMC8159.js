import { $ as defineProdDiagnostics, Q as prodReporters, W as useNuxtApp, Z as docsBase } from "./error-DLiBjqnw.js";
import { getCurrentInstance, getCurrentScope, hasInjectionContext, inject, isRef, onScopeDispose, ref, toValue, watchEffect } from "vue";
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/diagnostics/head.js
/**
* E6xxx
* Head / unhead runtime diagnostics.
*/
var unheadDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// node_modules/.pnpm/unhead@3.4.3_esbuild@0.28.2_rolldown@1.2.19_rollup@4.68.8_vite@8.3.8_@types+node@26.6.6_90bf0edebba7152f02104b85c3e75701/node_modules/unhead/dist/shared/unhead.CHEy9ana.mjs
function defineHeadPlugin(plugin, key) {
	if (key && typeof plugin === "function") plugin.key = key;
	return plugin;
}
// node_modules/.pnpm/unhead@3.4.3_esbuild@0.28.2_rolldown@1.2.19_rollup@4.68.8_vite@8.3.8_@types+node@26.6.6_90bf0edebba7152f02104b85c3e75701/node_modules/unhead/dist/shared/unhead.CGPOfp5O.mjs
var MetaTagsArrayable = /* @__PURE__ */ new Set([
	"theme-color",
	"google-site-verification",
	"author",
	"og:locale:alternate",
	"og:image",
	"og:video",
	"og:audio",
	"article:author",
	"article:tag",
	"book:author",
	"book:tag",
	"twitter:image"
]);
// @__NO_SIDE_EFFECTS__
function isUnsafeKey(key) {
	return key === "__proto__" || key === "constructor" || key === "prototype";
}
// node_modules/.pnpm/unhead@3.4.3_esbuild@0.28.2_rolldown@1.2.19_rollup@4.68.8_vite@8.3.8_@types+node@26.6.6_90bf0edebba7152f02104b85c3e75701/node_modules/unhead/dist/shared/unhead.o8j9utSy.mjs
var META_NAMESPACES = ["twitter", "fediverse"];
var PROPERTY_NAMESPACES = [
	"og",
	"book",
	"article",
	"profile",
	"fb",
	"payment"
];
var MEDIA_KEYS = [
	"ogImage",
	"ogVideo",
	"ogAudio",
	"twitterImage"
];
var HTTP_EQUIV_KEYS = [
	"contentType",
	"defaultStyle",
	"xUaCompatible"
];
var META_ALIASES = {
	articleExpirationTime: "article:expiration_time",
	articleModifiedTime: "article:modified_time",
	articlePublishedTime: "article:published_time",
	bookReleaseDate: "book:release_date",
	fbAppId: "fb:app_id",
	ogAudioSecureUrl: "og:audio:secure_url",
	ogAudioUrl: "og:audio",
	ogImageSecureUrl: "og:image:secure_url",
	ogImageUrl: "og:image",
	ogSiteName: "og:site_name",
	ogVideoSecureUrl: "og:video:secure_url",
	ogVideoUrl: "og:video",
	paymentExpiresAt: "payment:expires_at",
	paymentSuccessUrl: "payment:success_url",
	profileFirstName: "profile:first_name",
	profileLastName: "profile:last_name",
	profileUsername: "profile:username",
	msapplicationConfig: "msapplication-Config",
	msapplicationTileColor: "msapplication-TileColor",
	msapplicationTileImage: "msapplication-TileImage"
};
var CAPS_RE = /([A-Z])/g;
var OG_TWITTER_RE = /^(?:og|twitter)/;
var MetaPackingSchema = {
	appleItunesApp: { unpack: {
		entrySeparator: ", ",
		resolve: ({ key, value }) => `${fixKeyCase(key)}=${value}`
	} },
	refresh: {
		metaKey: "http-equiv",
		unpack: {
			entrySeparator: ";",
			resolve: ({ key, value }) => key === "seconds" ? `${value}` : void 0
		}
	},
	robots: { unpack: {
		entrySeparator: ", ",
		resolve: ({ key, value }) => typeof value === "boolean" ? fixKeyCase(key) : `${fixKeyCase(key)}:${value}`
	} },
	contentSecurityPolicy: {
		metaKey: "http-equiv",
		unpack: {
			entrySeparator: "; ",
			resolve: ({ key, value }) => `${fixKeyCase(key)} ${value}`
		}
	},
	charset: {}
};
function fixKeyCase(key) {
	const updated = key.replace(CAPS_RE, "-$1").toLowerCase();
	const prefixIndex = updated.indexOf("-");
	return prefixIndex === -1 ? updated : META_NAMESPACES.includes(updated.slice(0, prefixIndex)) || PROPERTY_NAMESPACES.includes(updated.slice(0, prefixIndex)) ? key.replace(CAPS_RE, ":$1").toLowerCase() : updated;
}
function sanitizeObject(input) {
	return Object.fromEntries(Object.entries(input).filter(([k, v]) => String(v) !== "false" && k));
}
function normalizeRobotsDirectives(input) {
	if (input.index !== false && input.follow !== false) return input;
	const value = { ...input };
	if (value.index === false) {
		delete value.index;
		if (value.noindex === void 0) value.noindex = true;
	}
	if (value.follow === false) {
		delete value.follow;
		if (value.nofollow === void 0) value.nofollow = true;
	}
	return value;
}
function transformObject(obj) {
	return Array.isArray(obj) ? obj.map(transformObject) : !obj || typeof obj !== "object" ? obj : Object.fromEntries(Object.entries(obj).map(([k, v]) => [fixKeyCase(k), transformObject(v)]));
}
function unpackToString(value, options = {}) {
	const { entrySeparator = "", keyValueSeparator = "", wrapValue, resolve } = options;
	return Object.entries(value).map(([key, val]) => {
		if (resolve) {
			const resolved = resolve({
				key,
				value: val
			});
			if (resolved !== void 0) return resolved;
		}
		const processedVal = typeof val === "object" ? unpackToString(val, options) : typeof val === "number" ? val.toString() : typeof val === "string" && wrapValue ? `${wrapValue}${val.replace(new RegExp(wrapValue, "g"), `\\${wrapValue}`)}${wrapValue}` : val;
		return `${key}${keyValueSeparator}${processedVal}`;
	}).join(entrySeparator);
}
function handleObjectEntry(key, value) {
	const sanitizedValue = sanitizeObject(value);
	const fixedKey = fixKeyCase(key);
	const attr = resolveMetaKeyType(fixedKey);
	if (!MetaTagsArrayable.has(fixedKey)) return [{
		[attr]: fixedKey,
		...sanitizedValue
	}];
	return unpackMeta(Object.fromEntries(Object.entries(sanitizedValue).map(([k, v]) => [`${key}${k === "url" ? "" : `${k[0].toUpperCase()}${k.slice(1)}`}`, v])) || {}).sort((a, b) => (a[attr]?.length || 0) - (b[attr]?.length || 0));
}
function resolveMetaKeyType(key) {
	if (MetaPackingSchema[key]?.metaKey === "http-equiv" || HTTP_EQUIV_KEYS.includes(key)) return "http-equiv";
	const fixed = fixKeyCase(key);
	const colonIndex = fixed.indexOf(":");
	return colonIndex === -1 ? "name" : PROPERTY_NAMESPACES.includes(fixed.slice(0, colonIndex)) ? "property" : "name";
}
function resolveMetaKeyValue(key) {
	return META_ALIASES[key] || fixKeyCase(key);
}
function resolvePackedMetaObjectValue(value, key) {
	if (key === "refresh") return `${value.seconds};url=${value.url}`;
	return unpackToString(transformObject(value), {
		keyValueSeparator: "=",
		entrySeparator: ", ",
		resolve: ({ value: value2, key: key2 }) => value2 === null ? "" : typeof value2 === "boolean" ? key2 : void 0,
		...MetaPackingSchema[key]?.unpack
	});
}
function unpackMeta(input) {
	const extras = [];
	const primitives = {};
	for (const [key, value] of Object.entries(input)) {
		if (Array.isArray(value)) {
			if (key === "themeColor") {
				value.forEach((v) => {
					if (typeof v === "object" && v !== null) extras.push({
						name: "theme-color",
						...v
					});
				});
				continue;
			}
			for (const v of value) if (typeof v === "object" && v !== null) {
				const urlProps = [];
				const otherProps = [];
				for (const [propKey, propValue] of Object.entries(v)) {
					const meta2 = unpackMeta({ [`${key}${propKey === "url" ? "" : `:${propKey}`}`]: propValue });
					(propKey === "url" ? urlProps : otherProps).push(...meta2);
				}
				extras.push(...urlProps, ...otherProps);
			} else extras.push(...typeof v === "string" ? unpackMeta({ [key]: v }) : handleObjectEntry(key, v));
			continue;
		}
		if (typeof value === "object" && value) {
			if (MEDIA_KEYS.includes(key)) {
				const prefix = key.startsWith("twitter") ? "twitter" : "og";
				const type = key.replace(OG_TWITTER_RE, "").toLowerCase();
				const metaKey = prefix === "twitter" ? "name" : "property";
				if (value.url) extras.push({
					[metaKey]: `${prefix}:${type}`,
					content: value.url
				});
				if (value.secureUrl) extras.push({
					[metaKey]: `${prefix}:${type}:secure_url`,
					content: value.secureUrl
				});
				for (const [propKey, propValue] of Object.entries(value)) if (propKey !== "url" && propKey !== "secureUrl") extras.push({
					[metaKey]: `${prefix}:${type}:${propKey}`,
					content: propValue
				});
			} else if (MetaTagsArrayable.has(fixKeyCase(key))) extras.push(...handleObjectEntry(key, value));
			else primitives[key] = sanitizeObject(key === "robots" ? normalizeRobotsDirectives(value) : value);
		} else primitives[key] = value;
	}
	const meta = Object.entries(primitives).map(([key, value]) => {
		if (key === "charset") return { charset: value === null ? "_null" : value };
		const metaKey = resolveMetaKeyType(key);
		const keyValue = resolveMetaKeyValue(key);
		const processedValue = value === null ? "_null" : typeof value === "object" ? resolvePackedMetaObjectValue(value, key) : typeof value === "number" ? value.toString() : value;
		return metaKey === "http-equiv" ? {
			"http-equiv": keyValue,
			"content": processedValue
		} : {
			[metaKey]: keyValue,
			content: processedValue
		};
	});
	return [...extras, ...meta].map((m) => !("content" in m) ? m : m.content === "_null" ? {
		...m,
		content: null
	} : m);
}
// node_modules/.pnpm/unhead@3.4.3_esbuild@0.28.2_rolldown@1.2.19_rollup@4.68.8_vite@8.3.8_@types+node@26.6.6_90bf0edebba7152f02104b85c3e75701/node_modules/unhead/dist/shared/unhead.DkxnqlHC.mjs
var FlatMetaPlugin = /* @__PURE__ */ defineHeadPlugin({
	key: "flatMeta",
	hooks: { "entries:normalize": (ctx) => {
		let hasFlatMeta = false;
		const tags = [];
		const tagsToAdd = [];
		for (const t of ctx.tags) {
			if (t.tag !== "_flatMeta") {
				tags.push(t);
				continue;
			}
			hasFlatMeta = true;
			for (const props of unpackMeta(t.props)) tagsToAdd.push({
				...t,
				tag: "meta",
				props
			});
		}
		if (!hasFlatMeta) return;
		for (const tag of tagsToAdd) tags.push(tag);
		ctx.tags = tags;
	} }
});
// node_modules/.pnpm/unhead@3.4.3_esbuild@0.28.2_rolldown@1.2.19_rollup@4.68.8_vite@8.3.8_@types+node@26.6.6_90bf0edebba7152f02104b85c3e75701/node_modules/unhead/dist/shared/unhead.DJuZwX9c.mjs
function walkResolver(val, resolve, key) {
	if (key === "_resolver") return val;
	if (typeof val === "function" && (!key || key !== "titleTemplate" && !key.startsWith("on"))) val = val();
	const v = resolve ? resolve(key, val) : val;
	if (Array.isArray(v)) {
		let out;
		for (let i = 0; i < v.length; i++) {
			const r = walkResolver(v[i], resolve);
			if (out) out[i] = r;
			else if (r !== v[i]) {
				out = v.slice(0, i);
				out[i] = r;
			}
		}
		return out || v;
	}
	if (v?.constructor === Object) {
		let next;
		for (const k in v) {
			const unsafe = /* @__PURE__ */ isUnsafeKey(k);
			const r = unsafe ? void 0 : walkResolver(v[k], resolve, k);
			if (!next && (unsafe || r !== v[k])) {
				next = {};
				for (const pk in v) {
					if (pk === k) break;
					next[pk] = v[pk];
				}
			}
			if (next && !unsafe) next[k] = r;
		}
		return next || v;
	}
	return v;
}
// node_modules/.pnpm/unhead@3.4.3_esbuild@0.28.2_rolldown@1.2.19_rollup@4.68.8_vite@8.3.8_@types+node@26.6.6_90bf0edebba7152f02104b85c3e75701/node_modules/unhead/dist/shared/unhead.Bf_fPVYA.mjs
var hasOwnProperty = Object.prototype.hasOwnProperty;
function hasOwn(object, key) {
	return hasOwnProperty.call(object, key);
}
// node_modules/.pnpm/@unhead+vue@3.4.3_@oxc-project+types@0.156.0_esbuild@0.28.2_lightningcss@1.33.0_rolldow_9a964066f2bd8937d14ac331ce37ce9b/node_modules/@unhead/vue/dist/shared/vue.DKb5ZKVl.mjs
var headSymbol = "usehead";
// @__NO_SIDE_EFFECTS__
function injectHead$1() {
	if (hasInjectionContext()) {
		const instance = inject(headSymbol);
		if (instance) return instance;
	}
	throw new Error("useHead() was called without provide context, ensure you call it through the setup() function.");
}
// node_modules/.pnpm/@unhead+vue@3.4.3_@oxc-project+types@0.156.0_esbuild@0.28.2_lightningcss@1.33.0_rolldow_9a964066f2bd8937d14ac331ce37ce9b/node_modules/@unhead/vue/dist/shared/vue.D2XR8FqS.mjs
var VueResolver = /* @__PURE__ */ Object.assign((_, value) => isRef(value) ? toValue(value) : value, { _static: true });
// node_modules/.pnpm/@unhead+vue@3.4.3_@oxc-project+types@0.156.0_esbuild@0.28.2_lightningcss@1.33.0_rolldow_9a964066f2bd8937d14ac331ce37ce9b/node_modules/@unhead/vue/dist/shared/vue.CXwiCT15.mjs
function useHead$1(input, options = {}) {
	const head = options.head || /* @__PURE__ */ injectHead$1();
	return head.ssr ? head.push(input || {}, options) : clientUseHead(head, input, options);
}
function clientUseHead(head, input, options = {}) {
	const scope = getCurrentScope();
	if (scope && !scope.active) return {
		patch() {},
		dispose() {},
		_i: -1
	};
	const deactivated = ref(false);
	if (options.onRendered && scope) {
		const _onRendered = options.onRendered;
		options = {
			...options,
			onRendered: (ctx) => scope.run(() => _onRendered(ctx))
		};
	}
	let entry;
	watchEffect(() => {
		const i = deactivated.value ? {} : walkResolver(input, VueResolver);
		if (entry) entry.patch(i);
		else entry = head.push(i, options);
	});
	if (getCurrentInstance()) {} else if (scope) onScopeDispose(() => entry.dispose());
	return entry;
}
function normalizeSeoMetaInput(input) {
	if (input._flatMeta) return input;
	const meta = {};
	for (const key in input) {
		if (!hasOwn(input, key) || key === "title" || key === "titleTemplate") continue;
		meta[key] = input[key];
	}
	return {
		title: input.title,
		titleTemplate: input.titleTemplate,
		_flatMeta: meta
	};
}
function useSeoMeta$1(input = {}, options = {}) {
	(options.head || /* @__PURE__ */ injectHead$1()).use(FlatMetaPlugin);
	const entry = useHead$1(normalizeSeoMetaInput(input), options);
	const corePatch = entry.patch;
	if (!entry.__patched) {
		entry.patch = (input2) => corePatch(normalizeSeoMetaInput(input2));
		entry.__patched = true;
	}
	return entry;
}
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/composables.js
/**
* Injects the head client from the Nuxt context or Vue inject.
*/
function injectHead(nuxtApp) {
	const nuxt = nuxtApp || useNuxtApp();
	return nuxt.ssrContext?.head || nuxt.runWithContext(() => {
		if (hasInjectionContext()) {
			const head = inject("usehead");
			if (!head) throw unheadDiagnostics.NUXT_E6001();
			return head;
		}
	});
}
function useHead(input, options = {}) {
	return useHead$1(input, {
		head: options.head || injectHead(options.nuxt),
		...options
	});
}
function useSeoMeta(input, options = {}) {
	return useSeoMeta$1(input, {
		head: options.head || injectHead(options.nuxt),
		...options
	});
}
export { useSeoMeta as n, useHead as t };

//# sourceMappingURL=head-CbMC8159.js.map