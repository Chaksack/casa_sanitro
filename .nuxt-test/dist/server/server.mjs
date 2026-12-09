import { l as __commonJSMin } from "./_nuxt/node-mjW3bG8f.js";
import { $ as defineProdDiagnostics, B as createNuxtApp, C as getRequestHeader, D as defu, E as splitCookiesString, G as useRuntimeConfig, H as definePayloadPlugin, K as asyncDataDefaults, Q as prodReporters, S as getCookie, T as setCookie, V as defineNuxtPlugin, W as useNuxtApp, X as executeAsync, Z as docsBase, a as defineNuxtRouteMiddleware, b as isNuxtError, d as navigationDiagnostics, f as LayoutMetaSymbol, h as isAbsoluteHref, i as useError, l as useRoute, m as PageRouteSymbol, n as clearError, p as LayoutSymbol, q as fetchDefaults, r as showError, s as navigateTo, t as _showErrorUnlessCrawler, v as createError, w as getResponseHeader, x as deleteCookie, y as createErrorFromThrown, z as applyPlugins } from "./_nuxt/error-DLiBjqnw.js";
import { n as useRequestFetch, r as $fetch, t as useRequestEvent } from "./_nuxt/ssr-DFWcjmzV.js";
import { n as useSeoMeta } from "./_nuxt/head-CbMC8159.js";
import "./_nuxt/state-uawWJ9IM.js";
import { a as _finishTransition, c as _wrapInTransition, d as useRoute$1, i as virtual_nuxt__nuxt_test_2Frouter_options_default, n as ssrRenderList$2, o as _mergeTransitionProps, r as NuxtLink, s as _startTransition, u as sanitizeTag } from "./_nuxt/render-list-DjFtv9NZ.js";
import { t as useState } from "./_nuxt/state-DJipatNP.js";
import { Fragment, Suspense, cloneVNode, computed, createApp, createCommentVNode, createElementBlock, createTextVNode, createVNode, customRef, defineAsyncComponent, defineComponent, getCurrentInstance, h, inject, isReactive, isReadonly, isRef, isShallow, isVNode, mergeProps, nextTick, onErrorCaptured, onServerPrefetch, provide, queuePostFlushCb, reactive, ref, renderSlot, resolveDynamicComponent, shallowReactive, shallowRef, toDisplayString, toRaw, toRef, toValue, unref, useSSRContext, withCtx } from "vue";
import "#internal/nuxt/paths";
import { createPinia, setActivePinia, shouldHydrate } from "/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/node_modules/.pnpm/pinia@4.1.0_@vue+devtools-api@8.2.1_typescript@6.0.3_vue@3.5.46_typescript@6.0.3_/node_modules/pinia/dist/pinia.js";
import { NavigationFailureType, RouterView, START_LOCATION, createMemoryHistory, createRouter, isNavigationFailure } from "vue-router";
import { ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderSuspense, ssrRenderVNode } from "vue/server-renderer";
// virtual:nuxt:.nuxt-test%2Fglobal-polyfills.mjs
if (!("global" in globalThis)) globalThis.global = globalThis;
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/diagnostics/manifest.js
/**
* E5xxx
* App manifest / route-rules runtime diagnostics.
*/
var manifestDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// virtual:nuxt:.nuxt-test%2Froute-rules.mjs
var foldedMatcher = /* @__PURE__ */ (() => {
	const $0 = {
		ssr: true,
		payload: false
	}, $1 = { ssr: false }, $2 = { payload: true };
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1);
		if (p === "/cart") r.push({ data: $0 });
		else if (p === "/wishlist") r.push({ data: $1 });
		else if (p === "/checkout") r.push({ data: $1 });
		else if (p === "/account") r.push({ data: $1 });
		else if (p === "/shop") r.push({ data: $2 });
		else if (p === "") r.push({ data: $2 });
		else if (p.charCodeAt(p.length - 1) === 47) {
			if (p === "/cart/") r.push({ data: $0 });
			else if (p === "/wishlist/") r.push({ data: $1 });
			else if (p === "/checkout/") r.push({ data: $1 });
			else if (p === "/account/") r.push({ data: $1 });
			else if (p === "/shop/") r.push({ data: $2 });
			else if (p === "/") r.push({ data: $2 });
		}
		let s = p.split("/");
		if (s.length > 1 && s[s.length - 1] === "") {
			s.pop();
			p = p.slice(0, -1);
		}
		if (s.length > 1) {
			if (s[1] === "products") r.push({
				data: $2,
				params: { "_": p.slice(10) }
			});
			else if (s[1] === "collections") r.push({
				data: $2,
				params: { "_": p.slice(13) }
			});
			else if (s[1] === "categories") r.push({
				data: $2,
				params: { "_": p.slice(12) }
			});
			else if (s[1] === "account") r.push({
				data: $1,
				params: { "_": p.slice(9) }
			});
			else if (s[1] === "order") r.push({
				data: $1,
				params: { "_": p.slice(7) }
			});
			else if (s[1] === "admin") r.push({
				data: $1,
				params: { "_": p.slice(7) }
			});
		}
		return r.reverse();
	};
})();
var decodeRoutePath = function decodeRoutePath(path) {
	if (!path.includes("%")) return path;
	const queryIndex = path.indexOf("?");
	const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	try {
		return queryIndex === -1 ? decodeURI(pathname) : decodeURI(pathname) + path.slice(queryIndex);
	} catch {
		return path;
	}
};
var resolveRoutePathDotSegments = function resolveRoutePathDotSegments(path) {
	const queryIndex = path.indexOf("?");
	const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	if (!/(?:^|\/)(?:\.|%2e)/i.test(pathname)) return path;
	const input = pathname.split("/");
	const output = [];
	const root = pathname.startsWith("/") ? 1 : 0;
	for (const [i, segment] of input.entries()) {
		const dots = /^(?:\.|%2e)(\.|%2e)?$/i.exec(segment);
		if (!dots) {
			output.push(segment);
			continue;
		}
		if (dots[1] && output.length > root) output.pop();
		if (i === input.length - 1) output.push("");
	}
	const resolved = output.join("/");
	return queryIndex === -1 ? resolved : resolved + path.slice(queryIndex);
};
var foldRouteCase = function foldRouteCase(path) {
	return path.replace(/[A-Z]+|[^\0-\x7F]/g, (char) => {
		if (char.charCodeAt(0) < 128) return char.toLowerCase();
		const upper = char.toUpperCase();
		if (upper.length !== 1 || upper.charCodeAt(0) < 128) return char;
		const lower = upper.toLowerCase();
		return lower.length === 1 && lower.toUpperCase() === upper ? lower : upper;
	});
};
var matchAllRouteRules = function matchAllRouteRules(match, path) {
	const matches = match(path);
	if (typeof path !== "string") return matches;
	const split = path.replace(/^[^?]*/, (pathname) => pathname.replace(/%2f/gi, "/"));
	if (split === path) return matches;
	for (const rules of match(split)) if (!matches.includes(rules)) matches.push(rules);
	return matches;
};
var normalizePath = (path, fold) => {
	if (typeof path !== "string") return path;
	const decoded = decodeRoutePath(resolveRoutePathDotSegments(path));
	return fold ? foldRouteCase(decoded) : decoded;
};
var virtual_nuxt__nuxt_test_2Froute_rules_default = (path) => defu({}, ...matchAllRouteRules((path) => foldedMatcher("", normalizePath(path, true)).map((r) => r.data), path).reverse());
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/composables/manifest.js
function routeRulesMatcher$1(path) {
	return virtual_nuxt__nuxt_test_2Froute_rules_default(path);
}
function getRouteRules(arg) {
	const path = typeof arg === "string" ? arg : arg.path;
	try {
		return routeRulesMatcher$1(path);
	} catch (e) {
		manifestDiagnostics.NUXT_E5003({
			path,
			cause: e
		});
		return {};
	}
}
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/composables/payload.js
/**
* This is an experimental function for configuring passing rich data from server -> client.
* @since 3.4.0
*/
function definePayloadReducer(name, reduce) {
	useNuxtApp().ssrContext["~payloadReducers"][name] = reduce;
}
// node_modules/.pnpm/@pinia+nuxt@1.0.3_@nuxt+schema@4.6.4_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7._6aed989fa1176df832633e89f8768215/node_modules/@pinia/nuxt/dist/runtime/payload-plugin.js
var payloadPlugin = definePayloadPlugin(() => {
	definePayloadReducer("skipHydrate", (data) => !shouldHydrate(data) && 1);
});
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/island-head.js
/**
* No-op `head.push` until the returned `unfreeze` runs. Plugin/transformer
* augmentations on the same head are unaffected.
*/
function freezeHead(head) {
	const realPush = head.push;
	head.push = () => ({
		dispose: () => {},
		patch: () => {},
		_i: 0
	});
	return () => {
		head.push = realPush;
	};
}
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/head/runtime/plugins/unhead.server.js
var plugin$3 = defineNuxtPlugin({
	name: "nuxt:head",
	enforce: "pre",
	setup(nuxtApp) {
		const head = nuxtApp.ssrContext.head;
		if (nuxtApp.ssrContext.islandContext) {
			const unfreeze = freezeHead(head);
			nuxtApp.hooks.hookOnce("app:created", unfreeze);
		}
		nuxtApp.vueApp.use(head);
	}
});
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/pages/runtime/utils.js
var ROUTE_KEY_PARENTHESES_RE = /(:\w+)\([^)]+\)/g;
var ROUTE_KEY_SYMBOLS_RE = /(:\w+)[?+*]/g;
var ROUTE_KEY_NORMAL_RE = /:\w+/g;
var interpolatePath = (route, match) => {
	return match.path.replace(ROUTE_KEY_PARENTHESES_RE, "$1").replace(ROUTE_KEY_SYMBOLS_RE, "$1").replace(ROUTE_KEY_NORMAL_RE, (r) => route.params[r.slice(1)]?.toString() || "");
};
var generateRouteKey = (routeProps, override) => {
	const matchedRoute = routeProps.route.matched.find((m) => m.components?.default === routeProps.Component.type);
	const source = override ?? matchedRoute?.meta.key ?? (matchedRoute && interpolatePath(routeProps.route, matchedRoute));
	return typeof source === "function" ? source(routeProps.route) : source;
};
/** @since 3.9.0 */
function toArray(value) {
	return Array.isArray(value) ? value : [value];
}
// node_modules/.pnpm/@vue+shared@3.5.46/node_modules/@vue/shared/dist/shared.cjs.prod.js
/**
* @vue/shared v3.5.46
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
var require_shared_cjs_prod = /* @__PURE__ */ __commonJSMin(((exports) => {
	Object.defineProperty(exports, "__esModule", { value: true });
	Array.isArray;
	var objectToString = Object.prototype.toString;
	var toTypeString = (value) => objectToString.call(value);
	var isPlainObject = (val) => toTypeString(val) === "[object Object]";
	exports.isPlainObject = isPlainObject;
}));
Object.assign(Object.create(null), {});
var pageIslandRoutes = Object.assign(Object.create(null), {});
// virtual:nuxt:.nuxt-test%2Fmiddleware.mjs
var globalMiddleware = [defineNuxtRouteMiddleware(async (to) => {
	let __temp, __restore;
	if (!to.meta?.validate) return;
	const result = ([__temp, __restore] = executeAsync(() => Promise.resolve(to.meta.validate(to))), __temp = await __temp, __restore(), __temp);
	if (result === true) return;
	return createError({
		fatal: false,
		status: result && (result.status || result.statusCode) || 404,
		statusText: result && (result.statusText || result.statusMessage) || `Page Not Found: ${to.fullPath}`,
		data: { path: to.fullPath }
	});
}, 1), /* @__PURE__ */ defineNuxtRouteMiddleware((to) => {
	if (!useNuxtApp().ssrContext?.islandContext) return;
	const rules = getRouteRules({ path: to.path });
	if (rules.redirect) {
		const path = rules.redirect.includes("#") ? rules.redirect : rules.redirect + to.hash;
		return navigateTo(path, { external: isAbsoluteHref(path) });
	}
})];
var namedMiddleware = {
	"admin-auth": () => import("./_nuxt/admin-auth-DNiDBxOL.js"),
	"customer-auth": () => import("./_nuxt/customer-auth-WUgT9ODy.js")
};
// app/pages/admin/products/import.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$38 = { layout: "admin" };
// app/pages/admin/products/new.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$37 = { layout: "admin" };
// app/pages/admin/promotions/new.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$36 = { layout: "admin" };
// app/pages/admin/settings/locations.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$35 = { layout: "settings" };
// app/pages/admin/settings/payments.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$34 = { layout: "settings" };
// app/pages/admin/settings/product-types.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$33 = { layout: "settings" };
// app/pages/admin/settings/profile.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$32 = { layout: "settings" };
// app/pages/admin/settings/publishable-keys.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$31 = { layout: "settings" };
// app/pages/admin/settings/regions.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$30 = { layout: "settings" };
// app/pages/admin/settings/return-reasons.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$29 = { layout: "settings" };
// app/pages/admin/settings/sales-channels.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$28 = { layout: "settings" };
// app/pages/admin/settings/secret-keys.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$27 = { layout: "settings" };
// app/pages/admin/settings/store.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$26 = { layout: "settings" };
// app/pages/admin/settings/tax-regions.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$25 = { layout: "settings" };
// app/pages/admin/settings/users.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$24 = { layout: "settings" };
// app/pages/admin/settings/webhooks.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$23 = { layout: "settings" };
// app/pages/admin/settings/workflows.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$22 = { layout: "settings" };
// app/pages/admin/customers/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$21 = { layout: "admin" };
// app/pages/admin/orders/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$20 = { layout: "admin" };
// app/pages/admin/price-lists/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$19 = { layout: "admin" };
// app/pages/admin/products/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$18 = { layout: "admin" };
// app/pages/admin/promotions/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$17 = { layout: "admin" };
// app/pages/admin/_kit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$16 = { layout: "admin" };
// app/pages/admin/analytics.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$15 = { layout: "admin" };
// app/pages/admin/categories.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$14 = { layout: "admin" };
// app/pages/admin/collections.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$13 = { layout: "admin" };
// app/pages/admin/customers/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$12 = { layout: "admin" };
// app/pages/admin/draft-orders.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$11 = { layout: "admin" };
// app/pages/admin/exchanges.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$10 = { layout: "admin" };
// app/pages/admin/gift-cards.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$9 = { layout: "admin" };
// app/pages/admin/inventory.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$8 = { layout: "admin" };
// app/pages/admin/invite.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$7 = { layout: "auth" };
// app/pages/admin/login.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$6 = { layout: "auth" };
// app/pages/admin/orders/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$5 = { layout: "admin" };
// app/pages/admin/price-lists/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$4 = { layout: "admin" };
// app/pages/admin/products/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$3 = { layout: "admin" };
// app/pages/admin/promotions/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$2 = { layout: "admin" };
// app/pages/admin/returns.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$1 = { layout: "admin" };
// app/pages/admin/reviews.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta = { layout: "admin" };
// virtual:nuxt:.nuxt-test%2Froutes.mjs
var _spaOnlyPageStub = { render: () => null };
var virtual_nuxt__nuxt_test_2Froutes_default = [
	{
		name: "admin-products-import",
		path: "/admin/products/import",
		meta: {
			...__nuxt_page_meta$38 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-products-new",
		path: "/admin/products/new",
		meta: {
			...__nuxt_page_meta$37 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-promotions-new",
		path: "/admin/promotions/new",
		meta: {
			...__nuxt_page_meta$36 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-locations",
		path: "/admin/settings/locations",
		meta: {
			...__nuxt_page_meta$35 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-payments",
		path: "/admin/settings/payments",
		meta: {
			...__nuxt_page_meta$34 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-product-types",
		path: "/admin/settings/product-types",
		meta: {
			...__nuxt_page_meta$33 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-profile",
		path: "/admin/settings/profile",
		meta: {
			...__nuxt_page_meta$32 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-publishable-keys",
		path: "/admin/settings/publishable-keys",
		meta: {
			...__nuxt_page_meta$31 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-regions",
		path: "/admin/settings/regions",
		meta: {
			...__nuxt_page_meta$30 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-return-reasons",
		path: "/admin/settings/return-reasons",
		meta: {
			...__nuxt_page_meta$29 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-sales-channels",
		path: "/admin/settings/sales-channels",
		meta: {
			...__nuxt_page_meta$28 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-secret-keys",
		path: "/admin/settings/secret-keys",
		meta: {
			...__nuxt_page_meta$27 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-store",
		path: "/admin/settings/store",
		meta: {
			...__nuxt_page_meta$26 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-tax-regions",
		path: "/admin/settings/tax-regions",
		meta: {
			...__nuxt_page_meta$25 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-users",
		path: "/admin/settings/users",
		meta: {
			...__nuxt_page_meta$24 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-webhooks",
		path: "/admin/settings/webhooks",
		meta: {
			...__nuxt_page_meta$23 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings-workflows",
		path: "/admin/settings/workflows",
		meta: {
			...__nuxt_page_meta$22 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "account-orders-id",
		path: "/account/orders/:id()",
		meta: { "middleware": "customer-auth" },
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-customers-id",
		path: "/admin/customers/:id()",
		meta: {
			...__nuxt_page_meta$21 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-orders-id",
		path: "/admin/orders/:id()",
		meta: {
			...__nuxt_page_meta$20 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-price-lists-id",
		path: "/admin/price-lists/:id()",
		meta: {
			...__nuxt_page_meta$19 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-products-id",
		path: "/admin/products/:id()",
		meta: {
			...__nuxt_page_meta$18 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-promotions-id",
		path: "/admin/promotions/:id()",
		meta: {
			...__nuxt_page_meta$17 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "order-confirmed-id",
		path: "/order/confirmed/:id()",
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "account-login",
		path: "/account/login",
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "account-register",
		path: "/account/register",
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-_kit",
		path: "/admin/_kit",
		meta: {
			...__nuxt_page_meta$16 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-analytics",
		path: "/admin/analytics",
		meta: {
			...__nuxt_page_meta$15 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-categories",
		path: "/admin/categories",
		meta: {
			...__nuxt_page_meta$14 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-collections",
		path: "/admin/collections",
		meta: {
			...__nuxt_page_meta$13 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-customers",
		path: "/admin/customers",
		meta: {
			...__nuxt_page_meta$12 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-draft-orders",
		path: "/admin/draft-orders",
		meta: {
			...__nuxt_page_meta$11 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-exchanges",
		path: "/admin/exchanges",
		meta: {
			...__nuxt_page_meta$10 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-gift-cards",
		path: "/admin/gift-cards",
		meta: {
			...__nuxt_page_meta$9 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-inventory",
		path: "/admin/inventory",
		meta: {
			...__nuxt_page_meta$8 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-invite",
		path: "/admin/invite",
		meta: __nuxt_page_meta$7 || {},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-login",
		path: "/admin/login",
		meta: __nuxt_page_meta$6 || {},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-orders",
		path: "/admin/orders",
		meta: {
			...__nuxt_page_meta$5 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-price-lists",
		path: "/admin/price-lists",
		meta: {
			...__nuxt_page_meta$4 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-products",
		path: "/admin/products",
		meta: {
			...__nuxt_page_meta$3 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-promotions",
		path: "/admin/promotions",
		meta: {
			...__nuxt_page_meta$2 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-returns",
		path: "/admin/returns",
		meta: {
			...__nuxt_page_meta$1 || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-reviews",
		path: "/admin/reviews",
		meta: {
			...__nuxt_page_meta || {},
			"middleware": "admin-auth"
		},
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin-settings",
		path: "/admin/settings",
		meta: { "middleware": "admin-auth" },
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "order-lookup",
		path: "/order/lookup",
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "collections-handle",
		path: "/collections/:handle()",
		component: () => import("./_nuxt/_handle_-DzRVpOJD.js")
	},
	{
		name: "products-handle",
		path: "/products/:handle()",
		component: () => import("./_nuxt/_handle_-CNCrkX7Q.js")
	},
	{
		name: "categories-handle",
		path: "/categories/:handle(.*)*",
		component: () => import("./_nuxt/_...handle_-B3UvNfrh.js")
	},
	{
		name: "about",
		path: "/about",
		component: () => import("./_nuxt/about-DBi4WDIK.js")
	},
	{
		name: "account",
		path: "/account",
		meta: { "middleware": "customer-auth" },
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "admin",
		path: "/admin",
		meta: { "middleware": "admin-auth" },
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "cart",
		path: "/cart",
		component: () => import("./_nuxt/cart-BvHrWbst.js")
	},
	{
		name: "checkout",
		path: "/checkout",
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "collections",
		path: "/collections",
		component: () => import("./_nuxt/collections-CBmOOqWq.js")
	},
	{
		name: "shop",
		path: "/shop",
		component: () => import("./_nuxt/shop-C8Nu6VSL.js")
	},
	{
		name: "wishlist",
		path: "/wishlist",
		component: () => Promise.resolve(_spaOnlyPageStub)
	},
	{
		name: "index",
		path: "/",
		component: () => import("./_nuxt/pages-D8_IpYK_.js")
	}
];
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/pages/runtime/plugins/router.js
var plugin$2 = defineNuxtPlugin({
	name: "nuxt:router",
	enforce: "pre",
	async setup(nuxtApp) {
		let __temp, __restore;
		let routerBase = useRuntimeConfig().app.baseURL;
		const history = virtual_nuxt__nuxt_test_2Frouter_options_default.history?.(routerBase) ?? createMemoryHistory(routerBase);
		const routes = virtual_nuxt__nuxt_test_2Frouter_options_default.routes ? ([__temp, __restore] = executeAsync(() => virtual_nuxt__nuxt_test_2Frouter_options_default.routes(virtual_nuxt__nuxt_test_2Froutes_default)), __temp = await __temp, __restore(), __temp) ?? virtual_nuxt__nuxt_test_2Froutes_default : virtual_nuxt__nuxt_test_2Froutes_default;
		let startPosition;
		const router = createRouter({
			...virtual_nuxt__nuxt_test_2Frouter_options_default,
			scrollBehavior: (to, from, savedPosition) => {
				if (from === START_LOCATION) {
					startPosition = savedPosition;
					return;
				}
				if (virtual_nuxt__nuxt_test_2Frouter_options_default.scrollBehavior) {
					router.options.scrollBehavior = virtual_nuxt__nuxt_test_2Frouter_options_default.scrollBehavior;
					if ("scrollRestoration" in (void 0).history) {
						const unsub = router.beforeEach(() => {
							unsub();
							(void 0).history.scrollRestoration = "manual";
						});
					}
					return virtual_nuxt__nuxt_test_2Frouter_options_default.scrollBehavior(to, START_LOCATION, startPosition || savedPosition);
				}
			},
			history,
			routes
		});
		nuxtApp.vueApp.use(router);
		const previousRoute = shallowRef(router.currentRoute.value);
		router.afterEach((_to, from) => {
			previousRoute.value = from;
		});
		Object.defineProperty(nuxtApp.vueApp.config.globalProperties, "previousRoute", { get: () => previousRoute.value });
		const initialURL = nuxtApp.ssrContext.url;
		const _route = shallowRef(router.currentRoute.value);
		const syncCurrentRoute = () => {
			_route.value = router.currentRoute.value;
		};
		router.afterEach((to, from) => {
			const lastTo = to.matched.at(-1)?.components?.default;
			const lastFrom = from.matched.at(-1)?.components?.default;
			if (lastTo === lastFrom) {
				if (generateRouteKey({
					route: to,
					Component: { type: lastTo }
				}) === generateRouteKey({
					route: from,
					Component: { type: lastFrom }
				})) syncCurrentRoute();
				return;
			}
			if (to.matched.length < from.matched.length && to.matched.every((m, i) => m.components?.default === from.matched[i]?.components?.default)) syncCurrentRoute();
		});
		const route = { sync: syncCurrentRoute };
		for (const key in _route.value) Object.defineProperty(route, key, {
			get: () => _route.value[key],
			enumerable: true
		});
		nuxtApp._route = shallowReactive(route);
		nuxtApp._middleware ||= {
			global: [],
			named: {}
		};
		const error = useError();
		const isServerPage = nuxtApp.ssrContext?.islandContext?.name?.startsWith("page_");
		function endNavigation(to) {
			delete nuxtApp._processingMiddleware;
			delete nuxtApp._middlewareTo;
		}
		if (!nuxtApp.ssrContext?.islandContext || isServerPage) router.afterEach(async (to, _from, failure) => {
			endNavigation(to);
			if (failure) await nuxtApp.callHook("page:loading:end");
			if (failure?.type === 4) return;
			if (to.redirectedFrom && to.fullPath !== initialURL) await nuxtApp.runWithContext(() => navigateTo(to.fullPath || "/"));
		});
		router.onError(async (_error, to) => {
			endNavigation(to);
			await nuxtApp.callHook("page:loading:end");
		});
		try {
			[__temp, __restore] = executeAsync(() => router.push(initialURL)), __temp = await __temp, __restore();
			[__temp, __restore] = executeAsync(() => router.isReady()), await __temp, __restore();
		} catch (error) {
			[__temp, __restore] = executeAsync(() => _showErrorUnlessCrawler(nuxtApp, error)), await __temp, __restore();
		}
		const resolvedInitialRoute = router.currentRoute.value;
		syncCurrentRoute();
		if (nuxtApp.ssrContext?.islandContext && !isServerPage) return { provide: { router } };
		const initialLayout = nuxtApp.payload.state._layout;
		router.beforeEach(async (to, from) => {
			return runMiddleware(to, from);
		});
		async function runMiddleware(to, from) {
			await nuxtApp.callHook("page:loading:start");
			to.meta = reactive(to.meta);
			if (nuxtApp.isHydrating && initialLayout && !isReadonly(to.meta.layout)) to.meta.layout = initialLayout;
			nuxtApp._processingMiddleware = true;
			nuxtApp._middlewareTo = to;
			if (!nuxtApp.ssrContext?.islandContext || isServerPage) {
				const middlewareEntries = /* @__PURE__ */ new Set([...globalMiddleware, ...nuxtApp._middleware.global]);
				for (const component of to.matched) {
					const componentMiddleware = component.meta.middleware;
					if (!componentMiddleware) continue;
					for (const entry of toArray(componentMiddleware)) middlewareEntries.add(entry);
				}
				const routeRules = getRouteRules({ path: to.path });
				if (routeRules.appMiddleware) for (const key in routeRules.appMiddleware) if (routeRules.appMiddleware[key]) middlewareEntries.add(key);
				else middlewareEntries.delete(key);
				for (const entry of middlewareEntries) {
					const middleware = typeof entry === "string" ? nuxtApp._middleware.named[entry] || await namedMiddleware[entry]?.().then((r) => r.default || r) : entry;
					if (!middleware) throw navigationDiagnostics.NUXT_E2004({
						entry: String(entry),
						validMiddleware: void 0
					});
					try {
						const run = () => nuxtApp.runWithContext(() => middleware(to, from));
						const result = await run();
						if (result === false || result instanceof Error) {
							const error = result || createError({
								status: 404,
								statusText: `Page Not Found: ${initialURL}`
							});
							await nuxtApp.runWithContext(() => showError(error));
							return false;
						}
						if (result === true) continue;
						if (result === false) return result;
						if (result) {
							if (isNuxtError(result) && result.fatal) await nuxtApp.runWithContext(() => showError(result));
							return result;
						}
					} catch (err) {
						const error = createErrorFromThrown(err);
						if (error.fatal) await nuxtApp.runWithContext(() => showError(error));
						return error;
					}
				}
			}
		}
		if (isServerPage) router.beforeResolve((to) => {
			const expected = pageIslandRoutes[nuxtApp.ssrContext.islandContext.name];
			const actual = to.matched.find((m) => (m.components?.default)?.__nuxt_island)?.components?.default;
			if (!expected || expected !== actual?.__nuxt_island) {
				nuxtApp.ssrContext["~renderResponse"] = {
					statusCode: 400,
					statusMessage: "Invalid island request path"
				};
				return false;
			}
		});
		router.afterEach((to, _from, failure) => {
			if (to.matched.length === 0 && !error.value && !isNavigationFailure(failure, NavigationFailureType.aborted | NavigationFailureType.cancelled)) return nuxtApp.runWithContext(() => showError(createError({
				status: 404,
				fatal: false,
				statusText: `Page not found: ${to.fullPath}`,
				data: { path: to.fullPath }
			})));
		});
		nuxtApp.hooks.hookOnce("app:created", async () => {
			try {
				if ("name" in resolvedInitialRoute) resolvedInitialRoute.name = void 0;
				await router.replace({
					...resolvedInitialRoute,
					force: true
				});
				router.options.scrollBehavior = virtual_nuxt__nuxt_test_2Frouter_options_default.scrollBehavior;
			} catch (error) {
				await _showErrorUnlessCrawler(nuxtApp, error);
			}
		});
		return { provide: { router } };
	}
}, 1);
// node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/app/composables/session.js
function useUserSession() {
	const serverEvent = useRequestEvent();
	const sessionState = useState("nuxt-session", () => null);
	const authReadyState = useState("nuxt-auth-ready", () => false);
	const requestFetch = useRequestFetch();
	const clear = async () => {
		await requestFetch("/api/_auth/session", {
			method: "DELETE",
			onResponse({ response: { headers } }) {
				if (serverEvent) {
					const res = serverEvent.res;
					for (const setCookie of headers.getSetCookie()) if (res.headers) res.headers.append("set-cookie", setCookie);
					else res.appendHeader?.("set-cookie", setCookie);
				}
			}
		});
		sessionState.value = null;
	};
	const fetch = async () => {
		sessionState.value = await requestFetch("/api/_auth/session", {
			headers: { accept: "application/json" },
			retry: false
		}).catch(() => null);
		if (!authReadyState.value) authReadyState.value = true;
	};
	const popupListener = (e) => {
		if (e.key === "temp-nuxt-auth-utils-popup") {
			fetch();
			(void 0).removeEventListener("storage", popupListener);
		}
	};
	const openInPopup = (route, size = {}) => {
		try {
			localStorage.setItem("temp-nuxt-auth-utils-popup", "true");
		} catch (error) {
			console.error("[nuxt-auth-utils] Could not use localStorage during popup flow initialization.", error);
		}
		const width = size.width ?? 960;
		const height = size.height ?? 600;
		const top = ((void 0).top?.outerHeight ?? 0) / 2 + ((void 0).top?.screenY ?? 0) - height / 2;
		const left = ((void 0).top?.outerWidth ?? 0) / 2 + ((void 0).top?.screenX ?? 0) - width / 2;
		(void 0).open(route, "nuxt-auth-utils-popup", `width=${width}, height=${height}, top=${top}, left=${left}, toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no`);
		(void 0).addEventListener("storage", popupListener);
	};
	return {
		ready: computed(() => authReadyState.value),
		loggedIn: computed(() => Boolean(sessionState.value?.user)),
		user: computed(() => sessionState.value?.user || null),
		session: sessionState,
		fetch,
		openInPopup,
		clear
	};
}
// node_modules/.pnpm/nuxt-auth-utils@0.6.2_confbox@0.3.2_dotenv@18.0.10_giget@3.3.1_jiti@2.7.0_magic-string@_c0ed32ef7b2f7980c66c6dad799e2824/node_modules/nuxt-auth-utils/dist/runtime/app/plugins/session.server.js
var session_server_default = defineNuxtPlugin({
	name: "session-fetch-plugin",
	enforce: "pre",
	async setup(nuxtApp) {
		let __temp, __restore;
		nuxtApp.payload.isCached = Boolean(useRequestEvent()?.context.cache);
		if (nuxtApp.payload.serverRendered && !nuxtApp.payload.prerenderedAt && !nuxtApp.payload.isCached && nuxtApp.$config.public.auth.loadStrategy !== "client-only") [__temp, __restore] = executeAsync(() => useUserSession().fetch()), await __temp, __restore();
	}
}, 1);
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/plugins/revive-payload.server.js
var reducers = [
	["NuxtError", (data) => isNuxtError(data) && data.toJSON()],
	["EmptyShallowRef", (data) => isRef(data) && isShallow(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
	["EmptyRef", (data) => isRef(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
	["ShallowRef", (data) => isRef(data) && isShallow(data) && data.value],
	["ShallowReactive", (data) => isReactive(data) && isShallow(data) && toRaw(data)],
	["Ref", (data) => isRef(data) && data.value],
	["Reactive", (data) => isReactive(data) && toRaw(data)]
];
var plugin$1 = /* @__PURE__ */ defineNuxtPlugin({
	name: "nuxt:revive-payload:server",
	setup() {
		for (const [reducer, fn] of reducers) definePayloadReducer(reducer, fn);
	}
});
// node_modules/.pnpm/klona@2.0.6/node_modules/klona/dist/index.mjs
function klona(x) {
	if (typeof x !== "object") return x;
	var k, tmp, str = Object.prototype.toString.call(x);
	if (str === "[object Object]") {
		if (x.constructor !== Object && typeof x.constructor === "function") {
			tmp = new x.constructor();
			for (k in x) if (x.hasOwnProperty(k) && tmp[k] !== x[k]) tmp[k] = klona(x[k]);
		} else {
			tmp = {};
			for (k in x) if (k === "__proto__") Object.defineProperty(tmp, k, {
				value: klona(x[k]),
				configurable: true,
				enumerable: true,
				writable: true
			});
			else tmp[k] = klona(x[k]);
		}
		return tmp;
	}
	if (str === "[object Array]") {
		k = x.length;
		for (tmp = Array(k); k--;) tmp[k] = klona(x[k]);
		return tmp;
	}
	if (str === "[object Set]") {
		tmp = /* @__PURE__ */ new Set();
		x.forEach(function(val) {
			tmp.add(klona(val));
		});
		return tmp;
	}
	if (str === "[object Map]") {
		tmp = /* @__PURE__ */ new Map();
		x.forEach(function(val, key) {
			tmp.set(klona(key), klona(val));
		});
		return tmp;
	}
	if (str === "[object Date]") return /* @__PURE__ */ new Date(+x);
	if (str === "[object RegExp]") {
		tmp = new RegExp(x.source, x.flags);
		tmp.lastIndex = x.lastIndex;
		return tmp;
	}
	if (str === "[object DataView]") return new x.constructor(klona(x.buffer));
	if (str === "[object ArrayBuffer]") return x.slice(0);
	if (str.slice(-6) === "Array]") return new x.constructor(x);
	return x;
}
// node_modules/.pnpm/fnv1a-64@0.1.2/node_modules/fnv1a-64/dist/index.mjs
/**
* Compute the 64-bit FNV-1a hash of a string as two 32-bit lanes.
*
* This is the fast core: no BigInt, no allocations, plain `Math.imul`-free
* 32-bit arithmetic. Prefer {@link fnv1a64Hex} or {@link fnv1a64Base36} for a
* usable key; use this directly only when you want to avoid string formatting.
*
* The hash is computed over UTF-16 code units (`str.charCodeAt(i)`), not UTF-8
* bytes. For ASCII input this matches a canonical FNV-1a-64; for non-ASCII it
* does not. See the README for details.
*
* @param str - The string to hash.
* @returns The `{ high, low }` 32-bit lanes of the 64-bit hash.
*/
function fnv1a64(str) {
	const len = str.length;
	let i = 0;
	let t0 = 0;
	let v0 = 8997;
	let t1 = 0;
	let v1 = 33826;
	let t2 = 0;
	let v2 = 40164;
	let t3 = 0;
	let v3 = 52210;
	while (i < len) {
		v0 ^= str.charCodeAt(i++);
		t0 = v0 * 435;
		t1 = v1 * 435;
		t2 = v2 * 435;
		t3 = v3 * 435;
		t2 += v0 << 8;
		t3 += v1 << 8;
		t1 += t0 >>> 16;
		v0 = t0 & 65535;
		t2 += t1 >>> 16;
		v1 = t1 & 65535;
		v3 = t3 + (t2 >>> 16) & 65535;
		v2 = t2 & 65535;
	}
	return {
		high: (v3 << 16 | v2) >>> 0,
		low: (v1 << 16 | v0) >>> 0
	};
}
/**
* Compute the 64-bit FNV-1a hash of a string as a `bigint`.
*
* Ergonomic and comparable, at the cost of composing the two lanes into a
* `bigint`. For a compact string key, prefer {@link fnv1a64Base36}.
*
* @param str - The string to hash.
* @returns The 64-bit hash as an unsigned `bigint`.
*/
function fnv1a64BigInt(str) {
	const { high, low } = fnv1a64(str);
	return BigInt(high) << 32n | BigInt(low);
}
var hexDigits = "0123456789abcdef";
Array.from({ length: 256 }, (_, i) => hexDigits.charAt(i >> 4) + hexDigits.charAt(i & 15));
/**
* Compute the 64-bit FNV-1a hash of a string as a base36 string.
*
* This is the shortest textual form (up to 13 characters) and is ideal for
* cache keys. The length varies with the value; it is not zero-padded. Equal
* inputs always produce identical strings.
*
* @param str - The string to hash.
* @returns A base36 string of the 64-bit hash.
*/
function fnv1a64Base36(str) {
	return fnv1a64BigInt(str).toString(36);
}
// node_modules/.pnpm/object-identity@0.2.3/node_modules/object-identity/index.js
function walk(input, seen) {
	if (input === null) return "L";
	let out, i = 0, keys = input, tmp = typeof input;
	if (tmp !== "object") {
		if (tmp === "number") return input - input === 0 ? "n" + input : "L";
		if (tmp === "string") return "s" + input;
		if (tmp === "bigint") return "n" + input;
		if (tmp === "boolean") return input ? "T" : "F";
		return;
	}
	let is_arr = Array.isArray(input);
	if (!is_arr) {
		if (input instanceof Date) return "d" + +input;
		if (input instanceof RegExp) return "r" + input.source + input.flags;
	}
	tmp = seen.indexOf(input);
	if (~tmp) return "~" + (tmp + 1);
	if (typeof input.toJSON === "function" && !ArrayBuffer.isView(input)) {
		input = input.toJSON();
		if (input === null || typeof input !== "object") return walk(input, seen);
		tmp = seen.indexOf(input);
		if (~tmp) return "~" + (tmp + 1);
		is_arr = Array.isArray(input);
	}
	seen.push(keys);
	if (is_arr) for (out = "a"; i < input.length; out += (tmp = walk(input[i++], seen)) === void 0 ? "L" : tmp);
	else if (input instanceof Set) {
		out = "e";
		for (let value of input) out += (tmp = walk(value, seen)) === void 0 ? "L" : tmp;
	} else if (input instanceof Map) {
		keys = [...input.keys()];
		if (keys.length > 1) keys.sort();
		for (out = "o"; i < keys.length; i++) if ((tmp = walk(input.get(keys[i]), seen)) !== void 0) out += keys[i] + tmp;
	} else if (input[Symbol.toStringTag] === void 0 || ArrayBuffer.isView(input)) {
		keys = Object.keys(input);
		if (keys.length > 1) keys.sort();
		for (out = "o"; i < keys.length; i++) if ((tmp = walk(input[keys[i]], seen)) !== void 0) out += keys[i] + tmp;
	} else throw new Error("Unsupported value");
	seen.pop();
	return out;
}
/**
* Canonicalize a value into a stable identity string. Two structurally-equal
* inputs return the same id, regardless of key order.
*
* @example
* ```ts
* identify({ a: 1, b: 2 }) === identify({ b: 2, a: 1 }); // true
* ```
*/
function identify(input) {
	return walk(input, []) ?? "U";
}
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/utils/hash.js
/**
* Hash an arbitrary value into a short, stable string key.
*
* Values are serialized to a canonical, locale-independent representation
* (equal structures hash equally regardless of key order or runtime locale),
* then digested with a fast non-cryptographic hash. This is what `useFetch` and
* `useAsyncData` use internally to derive their cache keys, so it is safe to use
* for the same purpose in your own code.
*
* The digest is non-cryptographic and must not be used for integrity checks.
*
* @since 4.5.0
*/
function hashKey(value) {
	return fnv1a64Base36(identify(value));
}
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/utils/debounce-tick.js
/**
* Debounce an async function so that repeated calls within the same tick are
* collapsed into a single call (plus a trailing call if arguments arrived
* while the debounced call was still pending).
*
* Adapted from https://github.com/unjs/perfect-debounce with the timeout
* replaced by Vue's post-flush callback queue.
*/
function debounceTick(fn, options = {}) {
	let leadingValue;
	let active = false;
	let resolveList = [];
	let currentPromise;
	let trailingArgs;
	const applyFn = (_this, args) => {
		const promise = _applyPromised(fn, _this, args);
		currentPromise = promise;
		promise.finally(() => {
			currentPromise = void 0;
			if (trailingArgs && !active) {
				const args = trailingArgs;
				trailingArgs = void 0;
				applyFn(_this, args);
			}
		});
		return promise;
	};
	return function(...args) {
		trailingArgs = args;
		if (currentPromise) return currentPromise;
		return new Promise((resolve) => {
			const shouldCallNow = options.leading && !active;
			if (!active) {
				active = true;
				queuePostFlushCb(() => {
					active = false;
					const flushArgs = trailingArgs ?? args;
					trailingArgs = void 0;
					const promise = options.leading ? leadingValue : applyFn(this, flushArgs);
					for (const _resolve of resolveList) _resolve(promise);
					resolveList = [];
				});
			}
			if (shouldCallNow) {
				leadingValue = applyFn(this, args);
				resolve(leadingValue);
			} else resolveList.push(resolve);
		});
	};
}
async function _applyPromised(fn, _this, args) {
	return await fn.apply(_this, args);
}
defineComponent({
	name: "ServerPlaceholder",
	render() {
		return createElementBlock("div");
	}
});
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/client-only.js
var clientOnlySymbol = Symbol.for("nuxt:client-only");
var ClientOnly = defineComponent({
	name: "ClientOnly",
	inheritAttrs: false,
	props: [
		"fallback",
		"placeholder",
		"placeholderTag",
		"fallbackTag"
	],
	setup(props, { slots, attrs }) {
		const mounted = shallowRef(false);
		const vm = getCurrentInstance();
		if (vm) vm._nuxtClientOnly = true;
		provide(clientOnlySymbol, true);
		return () => {
			if (mounted.value) {
				const vnodes = slots.default?.();
				if (vnodes && vnodes.length === 1 && true) return [cloneVNode(vnodes[0], attrs)];
				return vnodes;
			}
			const slot = slots.fallback || slots.placeholder;
			if (slot) return h(slot);
			const fallbackStr = props.fallback || props.placeholder || "";
			const fallbackTag = sanitizeTag(props.fallbackTag || props.placeholderTag, "span");
			return createElementBlock(fallbackTag, attrs, fallbackStr);
		};
	}
});
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/diagnostics/data.js
/**
* E3xxx
* Data fetching (useFetch / useAsyncData) runtime diagnostics.
*/
var dataDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/composables/asyncData.js
/** @internal */
function _createUseAsyncData(options = {}) {
	{
		function useAsyncData(...args) {
			const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
			if (_isAutoKeyNeeded(args[0], args[1])) args.unshift(autoKey);
			let [_key, _handler, opts = {}] = args;
			const key = isRef(_key) || typeof _key === "function" ? computed(() => toValue(_key)) : { value: _key };
			if (!key.value || typeof key.value !== "string") throw dataDiagnostics.NUXT_E3008();
			if (typeof _handler !== "function") throw dataDiagnostics.NUXT_E3009();
			const shouldFactoryOptionsOverride = typeof options === "function";
			const nuxtApp = useNuxtApp();
			const factoryOptions = shouldFactoryOptionsOverride ? options(opts) : options;
			if (!shouldFactoryOptionsOverride) for (const key in factoryOptions) {
				if (factoryOptions[key] === void 0) continue;
				if (opts[key] !== void 0) continue;
				opts[key] = factoryOptions[key];
			}
			opts.server ??= true;
			opts.default ??= getDefault;
			opts.getCachedData ??= getDefaultCachedData;
			opts.lazy ??= false;
			opts.immediate ??= true;
			opts.deep ??= asyncDataDefaults.deep;
			opts.dedupe ??= "cancel";
			opts.enabled ??= true;
			if (shouldFactoryOptionsOverride) for (const key in factoryOptions) {
				if (factoryOptions[key] === void 0) continue;
				opts[key] = factoryOptions[key];
			}
			nuxtApp._asyncData[key.value];
			let lastEntry;
			const getEntry = () => nuxtApp._asyncData[key.value] ?? lastEntry;
			function createInitialFetch() {
				const initialFetchOptions = {
					cause: "initial",
					dedupe: opts.dedupe
				};
				const existing = nuxtApp._asyncData[key.value];
				if (!existing?._init) {
					initialFetchOptions.cachedData = opts.getCachedData(key.value, nuxtApp, { cause: "initial" });
					nuxtApp._asyncData[key.value] = buildAsyncData(nuxtApp, key.value, _handler, opts, initialFetchOptions.cachedData);
					nuxtApp._asyncData[key.value]._initialCachedData = initialFetchOptions.cachedData;
				} else if (nuxtApp._asyncDataPromises[key.value]) initialFetchOptions.cachedData = existing._initialCachedData;
				lastEntry = nuxtApp._asyncData[key.value];
				return () => nuxtApp._asyncData[key.value].execute(initialFetchOptions);
			}
			const initialFetch = createInitialFetch();
			const asyncData = nuxtApp._asyncData[key.value];
			asyncData._deps++;
			const fetchOnServer = opts.server !== false && nuxtApp.payload.serverRendered;
			const isWithinVaporComponent = () => {
				return false;
			};
			if (fetchOnServer && opts.immediate) {
				const promise = initialFetch();
				if (getCurrentInstance() || isWithinVaporComponent()) onServerPrefetch(() => promise);
				else nuxtApp.hook("app:created", async () => {
					await promise;
				});
			}
			const asyncReturn = {
				data: writableComputedRef(() => getEntry()?.data, !opts.deep),
				pending: writableComputedRef(() => getEntry()?.pending),
				status: writableComputedRef(() => getEntry()?.status),
				error: writableComputedRef(() => getEntry()?.error),
				refresh: (...args) => {
					if (!nuxtApp._asyncData[key.value]?._init) return createInitialFetch()();
					return nuxtApp._asyncData[key.value].execute(...args);
				},
				execute: (...args) => asyncReturn.refresh(...args),
				clear: () => {
					const entry = nuxtApp._asyncData[key.value];
					if (entry?._abortController) try {
						entry._abortController.abort(new DOMException("AsyncData aborted by user.", "AbortError"));
					} finally {
						entry._abortController = void 0;
					}
					clearNuxtDataByKey(nuxtApp, key.value);
				}
			};
			const asyncDataPromise = Promise.resolve(nuxtApp._asyncDataPromises[key.value]).then(() => asyncReturn);
			Object.assign(asyncDataPromise, asyncReturn);
			Object.defineProperties(asyncDataPromise, {
				then: {
					enumerable: true,
					value: asyncDataPromise.then.bind(asyncDataPromise)
				},
				catch: {
					enumerable: true,
					value: asyncDataPromise.catch.bind(asyncDataPromise)
				},
				finally: {
					enumerable: true,
					value: asyncDataPromise.finally.bind(asyncDataPromise)
				}
			});
			return asyncDataPromise;
		}
		return useAsyncData;
	}
}
var useAsyncData = _createUseAsyncData();
function writableComputedRef(getter, shallow = false) {
	const forwardedRef = computed({
		get() {
			return getter()?.value;
		},
		set(value) {
			const ref = getter();
			if (ref) ref.value = value;
		}
	});
	if (shallow) forwardedRef.__v_isShallow = true;
	return forwardedRef;
}
/** @internal */
function _isAutoKeyNeeded(keyOrFetcher, fetcher) {
	if (typeof keyOrFetcher === "string") return false;
	if (typeof keyOrFetcher === "object" && keyOrFetcher !== null) return false;
	if (typeof keyOrFetcher === "function" && typeof fetcher === "function") return false;
	return true;
}
function clearNuxtDataByKey(nuxtApp, key) {
	delete nuxtApp.payload.data[key];
	delete nuxtApp.payload._errors[key];
	if (nuxtApp._asyncData[key]) {
		nuxtApp._asyncData[key].data.value = unref(nuxtApp._asyncData[key]._default());
		nuxtApp._asyncData[key].error.value = void 0;
		nuxtApp._asyncData[key].status.value = "idle";
		nuxtApp._asyncData[key]._initialCachedData = void 0;
	}
	delete nuxtApp._asyncDataPromises[key];
}
function pick(obj, keys) {
	const newObj = {};
	for (const key of keys) newObj[key] = obj[key];
	return newObj;
}
function buildAsyncData(nuxtApp, key, _handler, options, initialCachedData) {
	nuxtApp.payload._errors[key] ??= void 0;
	const hasCustomGetCachedData = options.getCachedData !== getDefaultCachedData;
	const handler = !import.meta.prerender || !nuxtApp.ssrContext?.["~sharedPrerenderCache"] ? _handler : (nuxtApp, options) => {
		const value = nuxtApp.ssrContext["~sharedPrerenderCache"].get(key);
		if (value) return value;
		const promise = Promise.resolve().then(() => nuxtApp.runWithContext(() => _handler(nuxtApp, options)));
		nuxtApp.ssrContext["~sharedPrerenderCache"].set(key, promise);
		return promise;
	};
	const _ref = options.deep ? ref : shallowRef;
	const hasCachedData = initialCachedData !== void 0;
	const unsubRefreshAsyncData = nuxtApp.hook("app:data:refresh", async (keys) => {
		if (!keys || keys.includes(key)) await asyncData.execute({ cause: "refresh:hook" });
	});
	const asyncData = {
		data: _ref(hasCachedData ? initialCachedData : options.default()),
		pending: computed(() => asyncData.status.value === "pending"),
		error: toRef(nuxtApp.payload._errors, key),
		status: shallowRef("idle"),
		execute: (...args) => {
			const [_opts, newValue = void 0] = args;
			const opts = _opts && newValue === void 0 && typeof _opts === "object" ? _opts : {};
			if (nuxtApp._asyncDataPromises[key]) {
				if ((opts.dedupe ?? options.dedupe) === "defer") return nuxtApp._asyncDataPromises[key];
			}
			{
				const cachedData = "cachedData" in opts ? opts.cachedData : options.getCachedData(key, nuxtApp, { cause: opts.cause ?? "refresh:manual" });
				if (cachedData !== void 0) {
					if (options.serialize !== false) nuxtApp.payload.data[key] = cachedData;
					asyncData.data.value = cachedData;
					asyncData.error.value = void 0;
					asyncData.status.value = "success";
					return Promise.resolve(cachedData);
				}
			}
			if (toValue(options.enabled) === false) return Promise.resolve(asyncData.data.value);
			if (asyncData._abortController) asyncData._abortController.abort(new DOMException("AsyncData request cancelled by deduplication", "AbortError"));
			asyncData._abortController = new AbortController();
			asyncData.status.value = "pending";
			const cleanupController = new AbortController();
			const promise = new Promise((resolve, reject) => {
				try {
					const timeout = opts.timeout ?? options.timeout;
					const mergedSignal = mergeAbortSignals([asyncData._abortController?.signal, opts?.signal], cleanupController.signal, timeout);
					if (mergedSignal.aborted) {
						const reason = mergedSignal.reason;
						reject(reason instanceof Error ? reason : new DOMException(String(reason ?? "Aborted"), "AbortError"));
						return;
					}
					mergedSignal.addEventListener("abort", () => {
						const reason = mergedSignal.reason;
						reject(reason instanceof Error ? reason : new DOMException(String(reason ?? "Aborted"), "AbortError"));
					}, {
						once: true,
						signal: cleanupController.signal
					});
					const ctx = { signal: mergedSignal };
					let run = () => Promise.resolve(handler(nuxtApp, ctx));
					if (options.middleware?.length) for (let i = options.middleware.length - 1; i >= 0; i--) {
						const middleware = options.middleware[i];
						const next = run;
						run = () => Promise.resolve(middleware(next, ctx));
					}
					return run().then(resolve, reject);
				} catch (err) {
					reject(err);
				}
			}).then(async (_result) => {
				if (nuxtApp._asyncDataPromises[key] !== promise) return;
				let result = _result;
				if (options.transform) result = await options.transform(_result);
				if (options.pick) result = pick(result, options.pick);
				if (options.serialize !== false) nuxtApp.payload.data[key] = result;
				asyncData.data.value = result;
				asyncData.error.value = void 0;
				asyncData.status.value = "success";
			}).catch((error) => {
				if (nuxtApp._asyncDataPromises[key] !== promise) return nuxtApp._asyncDataPromises[key];
				if (asyncData._abortController?.signal.aborted) return nuxtApp._asyncDataPromises[key];
				if (typeof DOMException !== "undefined" && error instanceof DOMException && error.name === "AbortError") {
					asyncData.status.value = "idle";
					return nuxtApp._asyncDataPromises[key];
				}
				asyncData.error.value = createError(error);
				asyncData.data.value = unref(options.default());
				asyncData.status.value = "error";
			}).finally(() => {
				cleanupController.abort();
				if (nuxtApp._asyncDataPromises[key] === promise) delete nuxtApp._asyncDataPromises[key];
			});
			nuxtApp._asyncDataPromises[key] = promise;
			return nuxtApp._asyncDataPromises[key];
		},
		_execute: debounceTick((...args) => asyncData.execute(...args)),
		_default: options.default,
		_deps: 0,
		_init: true,
		_hash: void 0,
		_off: () => {
			unsubRefreshAsyncData();
			if (nuxtApp._asyncData[key] !== asyncData) return;
			if (nuxtApp._asyncData[key]?._init) nuxtApp._asyncData[key]._init = false;
			if (nuxtApp._asyncDataPromises[key]) {
				asyncData._abortController?.abort(new DOMException("AsyncData request cancelled by unmount", "AbortError"));
				delete nuxtApp._asyncDataPromises[key];
				if (asyncData.status.value === "pending") asyncData.status.value = "idle";
			}
			if (!hasCustomGetCachedData) nextTick(() => {
				if (asyncData._deps > 0) return;
				asyncData.execute = () => Promise.resolve();
				if (nuxtApp._asyncData[key] === asyncData) {
					clearNuxtDataByKey(nuxtApp, key);
					delete nuxtApp._asyncData[key];
				}
			});
		}
	};
	return asyncData;
}
var getDefault = () => void 0;
var getDefaultCachedData = (key, nuxtApp, ctx) => {
	if (nuxtApp.isHydrating) return nuxtApp.payload.data[key];
	if (ctx.cause !== "refresh:manual" && ctx.cause !== "refresh:hook") return nuxtApp.static.data[key];
};
function mergeAbortSignals(signals, cleanupSignal, timeout) {
	const list = signals.filter((s) => !!s);
	if (typeof timeout === "number" && timeout >= 0) {
		const timeoutSignal = AbortSignal.timeout?.(timeout);
		if (timeoutSignal) list.push(timeoutSignal);
	}
	if (AbortSignal.any) return AbortSignal.any(list);
	const controller = new AbortController();
	for (const sig of list) if (sig.aborted) {
		const reason = sig.reason ?? new DOMException("Aborted", "AbortError");
		try {
			controller.abort(reason);
		} catch {
			controller.abort();
		}
		return controller.signal;
	}
	const onAbort = () => {
		const reason = list.find((s) => s.aborted)?.reason ?? new DOMException("Aborted", "AbortError");
		try {
			controller.abort(reason);
		} catch {
			controller.abort();
		}
	};
	for (const sig of list) sig.addEventListener?.("abort", onAbort, {
		once: true,
		signal: cleanupSignal
	});
	return controller.signal;
}
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/composables/fetch.js
var import_shared_cjs_prod = require_shared_cjs_prod();
var $fetch$1 = $fetch;
var MAYBE_REF_OR_GETTER_OPTION_KEYS = [
	"method",
	"baseURL",
	"query",
	"params",
	"body",
	"headers"
];
function generateOptionSegments(opts) {
	const segments = [toValue(opts.method)?.toUpperCase() || "GET", toValue(opts.baseURL)];
	for (const _obj of [opts.query || opts.params]) {
		const obj = toValue(_obj);
		if (!obj) continue;
		const unwrapped = {};
		for (const [key, value] of Object.entries(obj)) unwrapped[toValue(key)] = toValue(value);
		segments.push(unwrapped);
	}
	if (opts.body) {
		const value = toValue(opts.body);
		if (!value) segments.push(hashKey(value));
		else if (value instanceof ArrayBuffer) segments.push(hashKey(Object.fromEntries([...new Uint8Array(value).entries()].map(([k, v]) => [k, v.toString()]))));
		else if (value instanceof FormData) {
			const entries = [];
			for (const entry of value.entries()) {
				const [key, val] = entry;
				entries.push([key, val instanceof File ? `${val.name}:${val.size}:${val.lastModified}` : val]);
			}
			segments.push(hashKey(entries));
		} else if ((0, import_shared_cjs_prod.isPlainObject)(value)) segments.push(hashKey(reactive(value)));
		else try {
			segments.push(hashKey(value));
		} catch {
			dataDiagnostics.NUXT_E3002({ cause: value });
		}
	}
	return segments;
}
/** @internal */
function _createUseFetch(options = {}) {
	{
		function useFetch(request, arg1, arg2) {
			const [opts = {}, autoKey] = typeof arg1 === "string" ? [{}, arg1] : [arg1, arg2];
			const factoryOptions = typeof options === "function" ? options(opts) : options;
			const { server, lazy, default: defaultFn, transform, pick, watch: watchSources, immediate, getCachedData, deep, dedupe, timeout, enabled, serialize, middleware, _keySegments: keySegments, ...fetchOptions } = {
				...typeof options === "function" ? {} : factoryOptions,
				...opts,
				...typeof options === "function" ? factoryOptions : {}
			};
			const _request = computed(() => toValue(request));
			const key = computed(() => toValue(fetchOptions.key) || "$f" + hashKey([
				autoKey,
				typeof _request.value === "string" ? _request.value : "",
				...generateOptionSegments(fetchOptions),
				...keySegments ? keySegments.map((segment) => toValue(segment)) : []
			]));
			if (!fetchOptions.baseURL && typeof _request.value === "string" && _request.value[0] === "/" && _request.value[1] === "/") throw dataDiagnostics.NUXT_E3001({ url: _request.value });
			const _fetchOptions = reactive({
				...fetchDefaults,
				...fetchOptions,
				cache: typeof fetchOptions.cache === "boolean" ? void 0 : fetchOptions.cache
			});
			const _asyncDataOptions = {
				server,
				lazy,
				default: defaultFn,
				transform,
				pick,
				immediate,
				getCachedData,
				deep,
				dedupe,
				timeout,
				enabled,
				serialize,
				middleware,
				watch: watchSources === false ? [] : [...watchSources || [], _fetchOptions]
			};
			if (watchSources === false) _asyncDataOptions._keyTriggersExecute = false;
			return useAsyncData(key, (_, { signal }) => {
				let _$fetch = fetchOptions.$fetch || $fetch$1;
				if (!fetchOptions.$fetch) {
					if (typeof _request.value === "string" && _request.value[0] === "/" && (!toValue(fetchOptions.baseURL) || toValue(fetchOptions.baseURL)[0] === "/")) _$fetch = useRequestFetch();
				}
				const resolvedOptions = {
					signal,
					..._fetchOptions
				};
				for (const key of MAYBE_REF_OR_GETTER_OPTION_KEYS) if (typeof resolvedOptions[key] === "function") resolvedOptions[key] = toValue(resolvedOptions[key]);
				return _$fetch(_request.value, resolvedOptions);
			}, _asyncDataOptions);
		}
		return useFetch;
	}
}
var useFetch = _createUseFetch();
// node_modules/.pnpm/cookie-es@3.1.1/node_modules/cookie-es/dist/index.mjs
var COOKIE_MAX_AGE_LIMIT = 3456e4;
function endIndex(str, min, len) {
	const index = str.indexOf(";", min);
	return index === -1 ? len : index;
}
function eqIndex(str, min, max) {
	const index = str.indexOf("=", min);
	return index < max ? index : -1;
}
function valueSlice(str, min, max) {
	if (min === max) return "";
	let start = min;
	let end = max;
	do {
		const code = str.charCodeAt(start);
		if (code !== 32 && code !== 9) break;
	} while (++start < end);
	while (end > start) {
		const code = str.charCodeAt(end - 1);
		if (code !== 32 && code !== 9) break;
		end--;
	}
	return str.slice(start, end);
}
var NullObject = /* @__PURE__ */ (() => {
	const C = function() {};
	C.prototype = Object.create(null);
	return C;
})();
function parse(str, options) {
	const obj = new NullObject();
	const len = str.length;
	if (len < 2) return obj;
	const dec = options?.decode || decode;
	const allowMultiple = options?.allowMultiple || false;
	let index = 0;
	do {
		const eqIdx = eqIndex(str, index, len);
		if (eqIdx === -1) break;
		const endIdx = endIndex(str, index, len);
		if (eqIdx > endIdx) {
			index = str.lastIndexOf(";", eqIdx - 1) + 1;
			continue;
		}
		const key = valueSlice(str, index, eqIdx);
		if (options?.filter && !options.filter(key)) {
			index = endIdx + 1;
			continue;
		}
		const val = dec(valueSlice(str, eqIdx + 1, endIdx));
		if (allowMultiple) {
			const existing = obj[key];
			if (existing === void 0) obj[key] = val;
			else if (Array.isArray(existing)) existing.push(val);
			else obj[key] = [existing, val];
		} else if (obj[key] === void 0) obj[key] = val;
		index = endIdx + 1;
	} while (index < len);
	return obj;
}
function decode(str) {
	if (!str.includes("%")) return str;
	try {
		return decodeURIComponent(str);
	} catch {
		return str;
	}
}
var maxAgeRegExp = /^-?\d+$/;
var _nullProto = /* @__PURE__ */ Object.getPrototypeOf({});
function parseSetCookie(str, options) {
	const len = str.length;
	let _endIdx = len;
	let eqIdx = -1;
	for (let i = 0; i < len; i++) {
		const c = str.charCodeAt(i);
		if (c === 59) {
			_endIdx = i;
			break;
		}
		if (c === 61 && eqIdx === -1) eqIdx = i;
	}
	if (eqIdx >= _endIdx) eqIdx = -1;
	const name = eqIdx === -1 ? "" : _trim(str, 0, eqIdx);
	if (name && name in _nullProto) return void 0;
	let value = eqIdx === -1 ? _trim(str, 0, _endIdx) : _trim(str, eqIdx + 1, _endIdx);
	if (!name && !value) return void 0;
	if (name.length + value.length > 4096) return void 0;
	if (options?.decode !== false) value = _decode(value, options?.decode);
	const setCookie = {
		name,
		value
	};
	let index = _endIdx + 1;
	while (index < len) {
		let endIdx = len;
		let attrEqIdx = -1;
		for (let i = index; i < len; i++) {
			const c = str.charCodeAt(i);
			if (c === 59) {
				endIdx = i;
				break;
			}
			if (c === 61 && attrEqIdx === -1) attrEqIdx = i;
		}
		if (attrEqIdx >= endIdx) attrEqIdx = -1;
		const attr = attrEqIdx === -1 ? _trim(str, index, endIdx) : _trim(str, index, attrEqIdx);
		const val = attrEqIdx === -1 ? void 0 : _trim(str, attrEqIdx + 1, endIdx);
		if (val === void 0 || val.length <= 1024) switch (attr.toLowerCase()) {
			case "httponly":
				setCookie.httpOnly = true;
				break;
			case "secure":
				setCookie.secure = true;
				break;
			case "partitioned":
				setCookie.partitioned = true;
				break;
			case "domain":
				if (val) setCookie.domain = (val.charCodeAt(0) === 46 ? val.slice(1) : val).toLowerCase();
				break;
			case "path":
				setCookie.path = val;
				break;
			case "max-age":
				if (val && maxAgeRegExp.test(val)) setCookie.maxAge = Math.min(Number(val), COOKIE_MAX_AGE_LIMIT);
				break;
			case "expires": {
				if (!val) break;
				const date = new Date(val);
				if (Number.isFinite(date.valueOf())) {
					const maxDate = new Date(Date.now() + COOKIE_MAX_AGE_LIMIT * 1e3);
					setCookie.expires = date > maxDate ? maxDate : date;
				}
				break;
			}
			case "priority": {
				if (!val) break;
				const priority = val.toLowerCase();
				if (priority === "low" || priority === "medium" || priority === "high") setCookie.priority = priority;
				break;
			}
			case "samesite": {
				if (!val) break;
				const sameSite = val.toLowerCase();
				if (sameSite === "lax" || sameSite === "strict" || sameSite === "none") setCookie.sameSite = sameSite;
				else setCookie.sameSite = "lax";
				break;
			}
			default: {
				const attrLower = attr.toLowerCase();
				if (attrLower && !(attrLower in _nullProto)) setCookie[attrLower] = val;
			}
		}
		index = endIdx + 1;
	}
	return setCookie;
}
function _trim(str, start, end) {
	if (start === end) return "";
	let s = start;
	let e = end;
	while (s < e && (str.charCodeAt(s) === 32 || str.charCodeAt(s) === 9)) s++;
	while (e > s && (str.charCodeAt(e - 1) === 32 || str.charCodeAt(e - 1) === 9)) e--;
	return str.slice(s, e);
}
function _decode(value, decode) {
	if (!decode && !value.includes("%")) return value;
	try {
		return (decode || decodeURIComponent)(value);
	} catch {
		return value;
	}
}
// node_modules/.pnpm/ohash@2.0.12/node_modules/ohash/dist/_chunks/is-equal.mjs
function serialize(input) {
	if (typeof input === "string") return `'${input}'`;
	return new Serializer().serialize(input);
}
var asciiOrder = " _-,;:!?.'\"()[]{}@*/\\&#%`^+<=>|~$0123456789abcdefghijklmnopqrstuvwxyz";
var asciiWeights = /*@__PURE__*/ (function() {
	const weights = /* @__PURE__ */ new Uint8Array(128);
	for (let i = 0; i < 69; i++) weights[asciiOrder.charCodeAt(i)] = i + 1;
	for (let code = 65; code <= 90; code++) weights[code] = weights[code + 32];
	return weights;
})();
function compareStrings(a, b) {
	if (a === b) return 0;
	const length = Math.min(a.length, b.length);
	let tieBreaker = 0;
	for (let i = 0; i < length; i++) {
		const codeA = a.charCodeAt(i);
		const codeB = b.charCodeAt(i);
		if (codeA === codeB) continue;
		const weightA = codeA < 128 && asciiWeights[codeA] ? asciiWeights[codeA] : codeA + 128;
		const weightB = codeB < 128 && asciiWeights[codeB] ? asciiWeights[codeB] : codeB + 128;
		if (weightA !== weightB) return weightA < weightB ? -1 : 1;
		if (tieBreaker === 0) tieBreaker = codeA > codeB ? -1 : 1;
	}
	if (a.length !== b.length) return a.length < b.length ? -1 : 1;
	return tieBreaker;
}
var Serializer = /*@__PURE__*/ (function() {
	class Serializer {
		#context = /* @__PURE__ */ new Map();
		compare(a, b) {
			const typeA = typeof a;
			const typeB = typeof b;
			if (typeA === "string" && typeB === "string") return compareStrings(a, b);
			if (typeA === "number" && typeB === "number") return a - b;
			return compareStrings(this.serialize(a, true), this.serialize(b, true));
		}
		serialize(value, noQuotes) {
			if (value === null) return "null";
			switch (typeof value) {
				case "string": return noQuotes ? value : `'${value}'`;
				case "bigint": return `${value}n`;
				case "object": return this.$object(value);
				case "function": return this.$function(value);
			}
			return String(value);
		}
		serializeObject(object) {
			const objString = Object.prototype.toString.call(object);
			if (objString !== "[object Object]") return this.serializeBuiltInType(objString.length < 10 ? `unknown:${objString}` : objString.slice(8, -1), object);
			const constructor = object.constructor;
			const objName = constructor === Object || constructor === void 0 ? "" : constructor.name;
			if (objName !== "" && globalThis[objName] === constructor) return this.serializeBuiltInType(objName, object);
			if ("toJSON" in object && typeof object.toJSON === "function") {
				const json = object.toJSON();
				return objName + (json !== null && typeof json === "object" ? this.$object(json) : `(${this.serialize(json)})`);
			}
			const keys = Object.keys(object).sort(compareStrings);
			let content = `${objName}{`;
			for (let i = 0; i < keys.length; i++) {
				const key = keys[i];
				content += `${key}:${this.serialize(object[key])}`;
				if (i < keys.length - 1) content += ",";
			}
			return content + "}";
		}
		serializeBuiltInType(type, object) {
			const handler = this["$" + type];
			if (handler) return handler.call(this, object);
			if (typeof object.entries === "function") return this.serializeObjectEntries(type, object.entries());
			throw new Error(`Cannot serialize ${type}`);
		}
		serializeObjectEntries(type, entries) {
			const sortedEntries = Array.from(entries).sort((a, b) => this.compare(a[0], b[0]));
			let content = `${type}{`;
			for (let i = 0; i < sortedEntries.length; i++) {
				const [key, value] = sortedEntries[i];
				content += `${this.serialize(key, true)}:${this.serialize(value)}`;
				if (i < sortedEntries.length - 1) content += ",";
			}
			return content + "}";
		}
		$object(object) {
			let content = this.#context.get(object);
			if (content === void 0) {
				this.#context.set(object, `#${this.#context.size}`);
				content = this.serializeObject(object);
				this.#context.set(object, content);
			}
			return content;
		}
		$function(fn) {
			const fnStr = Function.prototype.toString.call(fn);
			if (fnStr.slice(-15) === "[native code] }") return `${fn.name || ""}()[native]`;
			return `${fn.name}(${fn.length})${fnStr.replace(/\s*\n\s*/g, "")}`;
		}
		$Array(arr) {
			let content = "[";
			for (let i = 0; i < arr.length; i++) {
				content += this.serialize(arr[i]);
				if (i < arr.length - 1) content += ",";
			}
			return content + "]";
		}
		$Date(date) {
			try {
				return `Date(${date.toISOString()})`;
			} catch {
				return `Date(null)`;
			}
		}
		$ArrayBuffer(arr) {
			return `ArrayBuffer[${new Uint8Array(arr).join(",")}]`;
		}
		$Set(set) {
			return `Set${this.$Array(Array.from(set).sort((a, b) => this.compare(a, b)))}`;
		}
		$Map(map) {
			return this.serializeObjectEntries("Map", map.entries());
		}
	}
	for (const type of [
		"Error",
		"RegExp",
		"URL"
	]) Serializer.prototype["$" + type] = function(val) {
		return `${type}(${val})`;
	};
	for (const type of [
		"Int8Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Int16Array",
		"Uint16Array",
		"Int32Array",
		"Uint32Array",
		"Float32Array",
		"Float64Array"
	]) Serializer.prototype["$" + type] = function(arr) {
		return `${type}[${arr.join(",")}]`;
	};
	for (const type of ["BigInt64Array", "BigUint64Array"]) Serializer.prototype["$" + type] = function(arr) {
		return `${type}[${arr.join("n,")}${arr.length > 0 ? "n" : ""}]`;
	};
	return Serializer;
})();
function isEqual(object1, object2) {
	if (object1 === object2) return true;
	if (serialize(object1) === serialize(object2)) return true;
	return false;
}
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/composables/cookie.js
function parseCookieValue(value) {
	if (value === "undefined") return;
	try {
		const parsed = JSON.parse(value);
		if (typeof parsed === "number" && String(parsed) !== value) return value;
		return parsed;
	} catch {
		return value;
	}
}
function resolveExpires(expires) {
	return typeof expires === "function" ? expires() : expires;
}
var CookieDefaults = {
	path: "/",
	watch: true,
	decode: (val) => val ? parseCookieValue(decodeURIComponent(val)) : val,
	encode: (val) => {
		if (typeof val !== "string" || val === "undefined") return encodeURIComponent(JSON.stringify(val));
		try {
			if (typeof JSON.parse(val) !== "string") return encodeURIComponent(JSON.stringify(val));
		} catch {}
		return encodeURIComponent(val);
	},
	refresh: false
};
function useCookie(name, _opts) {
	const opts = {
		...CookieDefaults,
		..._opts
	};
	opts.filter ??= (key) => key === name;
	const nuxtApp = useNuxtApp();
	const jar = readServerCookieJar(nuxtApp);
	const rawValue = opts.filter(name) ? jar[name] : void 0;
	const cookies = { [name]: rawValue === void 0 ? void 0 : opts.decode(rawValue) };
	let delay;
	if (opts.maxAge !== void 0) delay = opts.maxAge * 1e3;
	else if (opts.expires) {
		const expires = resolveExpires(opts.expires);
		if (expires) delay = expires.getTime() - Date.now();
	}
	const hasExpired = delay !== void 0 && delay <= 0;
	cookies[name] === void 0 || cookies[name];
	const cookie = cookieServerRef(name, klona(hasExpired ? void 0 : cookies[name] ?? opts.default?.()), opts, nuxtApp);
	if (!opts.readonly && rawValue === void 0) {
		const initialValue = cookie.value;
		if (initialValue !== void 0 && initialValue !== null) updateServerCookieJar(nuxtApp, name, opts.encode(initialValue));
	}
	{
		const writeFinalCookieValue = () => {
			const valueIsSame = isEqual(cookie.value, cookies[name]);
			if (opts.readonly || valueIsSame && !opts.refresh) return;
			nuxtApp._cookiesChanged ||= {};
			if (valueIsSame && opts.refresh && !nuxtApp._cookiesChanged[name]) return;
			nuxtApp._cookies ||= {};
			if (name in nuxtApp._cookies) {
				if (isEqual(cookie.value, nuxtApp._cookies[name])) return;
			}
			nuxtApp._cookies[name] = cookie.value;
			const encoded = cookie.value === null || cookie.value === void 0 ? void 0 : opts.encode(cookie.value);
			writeServerCookie(useRequestEvent(nuxtApp), name, encoded, opts);
		};
		const unhook = nuxtApp.hooks.hookOnce("app:rendered", writeFinalCookieValue);
		nuxtApp.hooks.hookOnce("app:error", () => {
			unhook();
			return writeFinalCookieValue();
		});
	}
	return cookie;
}
/**
* Cookie jar for the current request, seeded from the incoming `cookie` header.
*
* @see https://github.com/nuxt/nuxt/issues/22631
*/
function readServerCookieJar(nuxtApp) {
	const event = useRequestEvent(nuxtApp);
	const jar = nuxtApp._cookieJar ??= parse(getRequestHeader(event, "cookie") || "", { decode: identity });
	const setCookies = readResponseSetCookies(event);
	for (let i = nuxtApp._appliedSetCookies || 0; i < setCookies.length; i++) {
		const cookie = parseSetCookie(setCookies[i], { decode: false });
		if (!cookie) continue;
		if (cookie.maxAge !== void 0 && cookie.maxAge <= 0 || cookie.expires && cookie.expires.getTime() <= Date.now()) delete jar[cookie.name];
		else jar[cookie.name] = cookie.value;
	}
	nuxtApp._appliedSetCookies = setCookies.length;
	return jar;
}
function updateServerCookieJar(nuxtApp, name, value) {
	const jar = readServerCookieJar(nuxtApp);
	if (value === void 0) delete jar[name];
	else jar[name] = value;
}
function readResponseSetCookies(event) {
	return splitCookiesString(getResponseHeader(event, "set-cookie") ?? []);
}
var identity = (val) => val;
function toSerializeOptions(opts) {
	const { encode: _encode, decode: _decode, expires, ...rest } = opts;
	return {
		...rest,
		expires: resolveExpires(expires),
		encode: identity
	};
}
function writeServerCookie(event, name, value, opts = {}) {
	if (event) {
		const serializeOpts = toSerializeOptions(opts);
		if (value !== void 0) return setCookie(event, name, value, serializeOpts);
		if (getCookie(event, name) !== void 0 || responseSetsCookie(event, name)) return deleteCookie(event, name, serializeOpts);
	}
}
function responseSetsCookie(event, name) {
	for (const raw of readResponseSetCookies(event)) if (parseSetCookie(raw, { decode: false })?.name === name) return true;
	return false;
}
/**
* Custom ref that tracks explicit cookie writes on the server.
*
* This is required for the `refresh` option to ensure the cookie is
* re-written on SSR even when the value remains unchanged.
*/
function cookieServerRef(name, value, opts, nuxtApp) {
	const internalRef = ref(value);
	return customRef((track, trigger) => {
		return {
			get() {
				track();
				return internalRef.value;
			},
			set(newValue) {
				nuxtApp._cookiesChanged ||= {};
				nuxtApp._cookiesChanged[name] = true;
				if (!opts.readonly) updateServerCookieJar(nuxtApp, name, newValue === null || newValue === void 0 ? void 0 : opts.encode(newValue));
				internalRef.value = newValue;
				trigger();
			}
		};
	});
}
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/composables/layout.js
function routeRulesMatcher(path) {
	return virtual_nuxt__nuxt_test_2Froute_rules_default(path);
}
function resolveLayoutName(route, name) {
	return unref(name) ?? route?.meta.layout ?? routeRulesMatcher(route?.path ?? "/").appLayout ?? "default";
}
// virtual:nuxt:.nuxt-test%2Fplugins.server.mjs
var virtual_nuxt__nuxt_test_2Fplugins_server_default = [
	payloadPlugin,
	plugin$3,
	plugin$2,
	session_server_default,
	plugin$1,
	defineNuxtPlugin({
		name: "pinia",
		setup(nuxtApp) {
			const pinia = createPinia();
			nuxtApp.vueApp.use(pinia);
			setActivePinia(pinia);
			if (nuxtApp.payload && nuxtApp.payload.pinia) pinia.state.value = nuxtApp.payload.pinia;
			return { provide: { pinia } };
		},
		hooks: { "app:rendered"() {
			const nuxtApp = useNuxtApp();
			nuxtApp.payload.pinia = toRaw(nuxtApp.$pinia).state.value;
			setActivePinia(void 0);
		} }
	}),
	defineNuxtPlugin({ name: "nuxt:global-components" })
];
// virtual:nuxt:.nuxt-test%2Flayouts.mjs
var virtual_nuxt__nuxt_test_2Flayouts_default = {
	admin: defineAsyncComponent(() => import("./_nuxt/admin-DJFaZ_BN.js").then((m) => m.default || m)),
	auth: defineAsyncComponent(() => import("./_nuxt/auth-Cm8z9Q_s.js").then((m) => m.default || m)),
	default: defineAsyncComponent(() => import("./_nuxt/default-CaiA9fKL.js").then((m) => m.default || m)),
	settings: defineAsyncComponent(() => import("./_nuxt/settings-BV1a-YF6.js").then((m) => m.default || m))
};
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-layout.js
var LayoutLoader = defineComponent({
	name: "LayoutLoader",
	inheritAttrs: false,
	props: {
		name: String,
		layoutProps: Object
	},
	setup(props, context) {
		return () => h(virtual_nuxt__nuxt_test_2Flayouts_default[props.name], props.layoutProps, context.slots);
	}
});
var nuxt_layout_default = defineComponent({
	name: "NuxtLayout",
	inheritAttrs: false,
	props: {
		name: {
			type: [
				String,
				Boolean,
				Object
			],
			default: null
		},
		fallback: {
			type: [String, Object],
			default: null
		}
	},
	setup(props, context) {
		const nuxtApp = useNuxtApp();
		const injectedRoute = inject(PageRouteSymbol);
		const route = !injectedRoute || injectedRoute === useRoute() ? useRoute$1() : injectedRoute;
		const layout = computed(() => {
			let layout = resolveLayoutName(route, props.name);
			if (layout && !(layout in virtual_nuxt__nuxt_test_2Flayouts_default)) {
				if (props.fallback) layout = unref(props.fallback);
			}
			return layout;
		});
		provide(LayoutSymbol, layout);
		const resolveRouteLayout = (routeToCheck) => resolveLayoutName(routeToCheck, props.name);
		const layoutRef = shallowRef();
		context.expose({ layoutRef });
		const done = nuxtApp.deferHydration();
		let lastLayout;
		return () => {
			const hasTransition = !!layout.value && layout.value in virtual_nuxt__nuxt_test_2Flayouts_default && !!(route?.meta.layoutTransition ?? false);
			const transitionProps = hasTransition && _mergeTransitionProps([
				route?.meta.layoutTransition,
				false,
				{
					onBeforeLeave() {
						_startTransition(nuxtApp);
					},
					onAfterLeave() {
						_finishTransition(nuxtApp);
					}
				}
			]);
			const previouslyRenderedLayout = lastLayout;
			lastLayout = layout.value;
			return _wrapInTransition(transitionProps, { default: () => h(Suspense, {
				suspensible: true,
				onResolve: async () => {
					await nextTick(done);
				}
			}, { default: () => h(LayoutProvider, {
				layoutProps: mergeProps(context.attrs, route.meta.layoutProps ?? {}, { ref: layoutRef }),
				key: layout.value || void 0,
				name: layout.value,
				shouldProvide: !props.name,
				resolveRouteLayout,
				isRenderingNewLayout: (name) => {
					return name !== previouslyRenderedLayout && name === layout.value;
				},
				hasTransition
			}, context.slots) }) }).default();
		};
	}
});
var LayoutProvider = defineComponent({
	name: "NuxtLayoutProvider",
	inheritAttrs: false,
	props: {
		name: { type: [String, Boolean] },
		layoutProps: { type: Object },
		hasTransition: { type: Boolean },
		shouldProvide: { type: Boolean },
		isRenderingNewLayout: {
			type: Function,
			required: true
		},
		resolveRouteLayout: {
			type: Function,
			required: true
		}
	},
	setup(props, context) {
		const name = props.name;
		if (props.shouldProvide) provide(LayoutMetaSymbol, { isCurrent: (route) => name === false || name === props.resolveRouteLayout(route) });
		const injectedRoute = inject(PageRouteSymbol);
		const isNotWithinNuxtPage = injectedRoute && injectedRoute === useRoute();
		const enclosingLayout = inject(LayoutMetaSymbol, null);
		if (isNotWithinNuxtPage) {
			const vueRouterRoute = useRoute$1();
			const reactiveChildRoute = {};
			for (const _key in vueRouterRoute) {
				const key = _key;
				Object.defineProperty(reactiveChildRoute, key, {
					enumerable: true,
					get: () => {
						return props.isRenderingNewLayout(props.name) && (!enclosingLayout || enclosingLayout.isCurrent(vueRouterRoute)) ? vueRouterRoute[key] : injectedRoute[key];
					}
				});
			}
			provide(PageRouteSymbol, shallowReactive(reactiveChildRoute));
		}
		return () => {
			if (!name || typeof name === "string" && !(name in virtual_nuxt__nuxt_test_2Flayouts_default)) return context.slots.default?.();
			return h(LayoutLoader, {
				key: name,
				layoutProps: props.layoutProps,
				name
			}, context.slots);
		};
	}
});
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/route-provider.js
var defineRouteProvider = (name = "RouteProvider") => defineComponent({
	name,
	props: {
		route: {
			type: Object,
			required: true
		},
		vnode: Object,
		vnodeRef: Object,
		renderKey: String,
		trackRootNodes: Boolean,
		routeRecord: Object
	},
	setup(props) {
		const previousKey = props.renderKey;
		const previousRoute = props.route;
		const route = {};
		for (const key in props.route) Object.defineProperty(route, key, {
			get: () => previousKey === props.renderKey ? props.route[key] : previousRoute[key],
			enumerable: true
		});
		provide(PageRouteSymbol, shallowReactive(route));
		return () => {
			if (!props.vnode) return props.vnode;
			return h(props.vnode, { ref: props.vnodeRef });
		};
	}
});
var RouteProvider = defineRouteProvider();
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/pages/runtime/page.js
var page_default = defineComponent({
	name: "NuxtPage",
	inheritAttrs: false,
	props: {
		name: { type: String },
		transition: {
			type: [Boolean, Object],
			default: void 0
		},
		keepalive: {
			type: [Boolean, Object],
			default: void 0
		},
		route: { type: Object },
		pageKey: {
			type: [Function, String],
			default: null
		}
	},
	setup(props, { attrs, slots, expose }) {
		const nuxtApp = useNuxtApp();
		const pageRef = ref();
		inject(PageRouteSymbol, null);
		expose({ pageRef });
		inject(LayoutMetaSymbol, null);
		nuxtApp.deferHydration();
		return () => {
			return h(RouterView, {
				name: props.name,
				route: props.route,
				...attrs
			}, { default: markStableSlot((routeProps) => {
				return h(Suspense, { suspensible: true }, { default() {
					return h(RouteProvider, {
						vnode: slots.default ? normalizeSlot(slots.default, routeProps) : routeProps.Component,
						route: routeProps.route,
						vnodeRef: pageRef
					});
				} });
			}) });
		};
	}
});
function markStableSlot(fn) {
	const wrapped = ((routeProps) => {
		const result = fn(routeProps);
		if (Array.isArray(result)) return result;
		if (result == null || !isVNode(result)) return [createCommentVNode()];
		return [result];
	});
	wrapped._n = true;
	return wrapped;
}
function normalizeSlot(slot, data) {
	const slotContent = slot(data);
	return slotContent.length === 1 ? h(slotContent[0]) : h(Fragment, void 0, slotContent);
}
// app/composables/useToast.ts
var seq = 0;
function useToast() {
	const toasts = useState("ui-toasts", () => []);
	function dismiss(id) {
		toasts.value = toasts.value.filter((t) => t.id !== id);
	}
	function push(message, tone = "ok", ttl = 4e3) {
		const id = ++seq;
		toasts.value = [...toasts.value, {
			id,
			message,
			tone
		}];
		return id;
	}
	return {
		toasts,
		dismiss,
		success: (m) => push(m, "ok"),
		error: (m) => push(m, "danger", 6e3),
		info: (m) => push(m, "neutral"),
		push
	};
}
// app/components/ui/Toast.vue?vue&type=script&setup=true&lang.ts
var Toast_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Toast",
	__ssrInlineRender: true,
	setup(__props) {
		const { toasts, dismiss } = useToast();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				class: "ui-toasts",
				role: "region",
				"aria-label": "Notifications",
				"aria-live": "polite"
			}, _attrs))} data-v-ce6c7de8><!--[-->`);
			ssrRenderList$2(unref(toasts), (t) => {
				_push(`<div class="ui-toast"${ssrRenderAttr("data-tone", t.tone)} data-v-ce6c7de8><span class="ui-toast__dot" aria-hidden="true" data-v-ce6c7de8></span><p class="ui-toast__msg" data-v-ce6c7de8>${ssrInterpolate(t.message)}</p><button type="button" class="ui-toast__close" aria-label="Dismiss notification" data-v-ce6c7de8><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-ce6c7de8><path d="M18 6 6 18M6 6l12 12" data-v-ce6c7de8></path></svg></button></div>`);
			});
			_push(`<!--]--></div>`);
		};
	}
});
// \0plugin-vue:export-helper
var _plugin_vue_export_helper_default = (sfc, props) => {
	const target = sfc.__vccOpts || sfc;
	for (const [key, val] of props) target[key] = val;
	return target;
};
// app/components/ui/Toast.vue
var _sfc_setup$4 = Toast_vue_vue_type_script_setup_true_lang_default.setup;
Toast_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/Toast.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var Toast_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(Toast_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ce6c7de8"]]), { __name: "UiToast" });
// app/app.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_NuxtLayout = nuxt_layout_default;
	const _component_NuxtPage = page_default;
	const _component_UiToast = Toast_default;
	_push(`<!--[-->`);
	_push(ssrRenderComponent(_component_NuxtLayout, null, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(ssrRenderComponent(_component_NuxtPage, null, null, _parent, _scopeId));
			else return [createVNode(_component_NuxtPage)];
		}),
		_: 1
	}, _parent));
	_push(ssrRenderComponent(_component_UiToast, null, null, _parent));
	_push(`<!--]-->`);
}
var _sfc_setup$3 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("app.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var app_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// app/components/ui/Button.vue?vue&type=script&setup=true&lang.ts
var Button_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Button",
	__ssrInlineRender: true,
	props: {
		variant: { default: "secondary" },
		size: { default: "md" },
		type: { default: "button" },
		to: {},
		href: {},
		loading: { type: Boolean },
		disabled: { type: Boolean },
		block: { type: Boolean },
		icon: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const isLink = computed(() => Boolean(props.to || props.href));
		const classes = computed(() => [
			"ui-btn",
			`ui-btn--${props.variant}`,
			`ui-btn--${props.size}`,
			{
				"ui-btn--block": props.block,
				"ui-btn--icon": props.icon,
				"is-loading": props.loading
			}
		]);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			if (unref(isLink)) _push(ssrRenderComponent(_component_NuxtLink, mergeProps({
				to: __props.to ?? __props.href,
				class: unref(classes),
				"aria-disabled": __props.disabled || void 0
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default", {}, void 0, true)];
				}),
				_: 3
			}, _parent));
			else {
				_push(`<button${ssrRenderAttrs(mergeProps({
					type: __props.type,
					class: unref(classes),
					disabled: __props.disabled || __props.loading,
					"aria-busy": __props.loading || void 0
				}, _attrs))} data-v-1f7dc170>`);
				if (__props.loading) _push(`<span class="ui-btn__spinner" aria-hidden="true" data-v-1f7dc170></span>`);
				else _push(`<!---->`);
				ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
				_push(`</button>`);
			}
		};
	}
});
// app/components/ui/Button.vue
var _sfc_setup$2 = Button_vue_vue_type_script_setup_true_lang_default.setup;
Button_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/Button.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Button_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(Button_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1f7dc170"]]), { __name: "UiButton" });
// app/error.vue?vue&type=script&setup=true&lang.ts
var error_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "error",
	__ssrInlineRender: true,
	props: { error: {} },
	setup(__props) {
		const props = __props;
		const isAdmin = computed(() => useRoute().path.startsWith("/admin"));
		const notFound = computed(() => props.error.statusCode === 404);
		useSeoMeta({
			title: () => notFound.value ? "Not found" : "Something went wrong",
			robots: "noindex"
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLayout = nuxt_layout_default;
			const _component_UiButton = Button_default;
			_push(ssrRenderComponent(_component_NuxtLayout, mergeProps({ name: unref(isAdmin) ? "auth" : "default" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<section class="err" data-v-7a98014b${_scopeId}><p class="eyebrow mono" data-v-7a98014b${_scopeId}>${ssrInterpolate(__props.error.statusCode)}</p><h1 class="section-heading" data-v-7a98014b${_scopeId}>${ssrInterpolate(unref(notFound) ? "We couldn't find that page." : "Something went wrong.")} <span class="heading-second" data-v-7a98014b${_scopeId}>${ssrInterpolate(unref(notFound) ? "It may have moved or sold out." : "Please try again in a moment.")}</span></h1><div class="row" data-v-7a98014b${_scopeId}>`);
						_push(ssrRenderComponent(_component_UiButton, {
							variant: "primary",
							onClick: ($event) => ("clearError" in _ctx ? _ctx.clearError : unref(clearError))({ redirect: unref(isAdmin) ? "/admin" : "/" })
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(isAdmin) ? "Back to admin" : "Back to the shop")}`);
								else return [createTextVNode(toDisplayString(unref(isAdmin) ? "Back to admin" : "Back to the shop"), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div></section>`);
					} else return [createVNode("section", { class: "err" }, [
						createVNode("p", { class: "eyebrow mono" }, toDisplayString(__props.error.statusCode), 1),
						createVNode("h1", { class: "section-heading" }, [createTextVNode(toDisplayString(unref(notFound) ? "We couldn't find that page." : "Something went wrong.") + " ", 1), createVNode("span", { class: "heading-second" }, toDisplayString(unref(notFound) ? "It may have moved or sold out." : "Please try again in a moment."), 1)]),
						createVNode("div", { class: "row" }, [createVNode(_component_UiButton, {
							variant: "primary",
							onClick: ($event) => ("clearError" in _ctx ? _ctx.clearError : unref(clearError))({ redirect: unref(isAdmin) ? "/admin" : "/" })
						}, {
							default: withCtx(() => [createTextVNode(toDisplayString(unref(isAdmin) ? "Back to admin" : "Back to the shop"), 1)]),
							_: 1
						}, 8, ["onClick"])])
					])];
				}),
				_: 1
			}, _parent));
		};
	}
});
// app/error.vue
var _sfc_setup$1 = error_vue_vue_type_script_setup_true_lang_default.setup;
error_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("error.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var error_default = /*#__PURE__*/ _plugin_vue_export_helper_default(error_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-7a98014b"]]);
// virtual:nuxt:.nuxt-test%2Fisland-renderer.mjs
var IslandRenderer = () => null;
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-root.vue
var _sfc_main = {
	__name: "nuxt-root",
	__ssrInlineRender: true,
	setup(__props) {
		const nuxtApp = useNuxtApp();
		nuxtApp.deferHydration();
		nuxtApp.ssrContext.url;
		const SingleRenderer = false;
		provide(PageRouteSymbol, useRoute());
		nuxtApp.hooks.callHookWith((hooks) => hooks.map((hook) => hook()), "vue:setup", []);
		const error = useError();
		const abortRender = error.value && !nuxtApp.ssrContext.error;
		function invokeAppErrorHandler(err, target, info) {
			const errorHandler = nuxtApp.vueApp.config.errorHandler;
			if (errorHandler && !errorHandler.__nuxt_default) try {
				errorHandler(err, target, info);
			} catch (handlerError) {
				console.error("[nuxt] Error in `app.config.errorHandler`", handlerError);
			}
		}
		onErrorCaptured((err, target, info) => {
			nuxtApp.hooks.callHook("vue:error", err, target, info)?.catch((hookError) => console.error("[nuxt] Error in `vue:error` hook", hookError));
			{
				const p = nuxtApp.runWithContext(() => showError(createErrorFromThrown(err, {
					instance: target,
					route: nuxtApp._route
				})));
				onServerPrefetch(() => p);
				invokeAppErrorHandler(err, target, info);
				return false;
			}
		});
		const islandContext = nuxtApp.ssrContext.islandContext;
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderSuspense(_push, {
				default: () => {
					if (unref(abortRender)) _push(`<div></div>`);
					else if (unref(error)) _push(ssrRenderComponent(unref(error_default), { error: unref(error) }, null, _parent));
					else if (unref(islandContext)) _push(ssrRenderComponent(unref(IslandRenderer), { context: unref(islandContext) }, null, _parent));
					else if (unref(SingleRenderer)) ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(SingleRenderer)), null, null), _parent);
					else _push(ssrRenderComponent(unref(app_default), null, null, _parent));
				},
				_: 1
			});
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/components/nuxt-root.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
// node_modules/.pnpm/nuxt@4.6.4_@babel+plugin-syntax-jsx@7.29.7_@babel+core@7.29.13__@babel+plugin-syntax-ty_ccd994fb0f1de01797429d445ee87987/node_modules/nuxt/dist/app/entry.js
var entry = async function createNuxtAppServer(ssrContext) {
	const vueApp = createApp(_sfc_main);
	const nuxt = createNuxtApp({
		vueApp,
		ssrContext
	});
	try {
		await applyPlugins(nuxt, virtual_nuxt__nuxt_test_2Fplugins_server_default);
		await nuxt.hooks.callHook("app:created", vueApp);
	} catch (error) {
		await nuxt.hooks.callHook("app:error", error);
		nuxt.payload.error ||= createErrorFromThrown(error, { route: nuxt._route });
	}
	if (ssrContext && (ssrContext["~renderResponse"] || ssrContext._renderResponse)) throw new Error("skipping render");
	return vueApp;
};
var entry_default = ((ssrContext) => entry(ssrContext));
export { ClientOnly as a, entry_default as default, useFetch as i, _plugin_vue_export_helper_default as n, useUserSession as o, useCookie as r, Button_default as t };

//# sourceMappingURL=server.mjs.map