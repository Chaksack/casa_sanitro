import { n as ssrRenderList$2, r as NuxtLink, t as renderList$2 } from "./render-list-DjFtv9NZ.js";
import { i as useRegion, n as Price_default, r as useWishlistStore, t as useQuickAddStore } from "./quick-add-EAizOBhm.js";
import { n as apiErrorMessage, t as useCartStore } from "./cart-6j_NexQh.js";
import { a as ClientOnly, n as _plugin_vue_export_helper_default, o as useUserSession, t as Button_default } from "../server.mjs";
import { l as useRoute, u as useRouter } from "./error-DLiBjqnw.js";
import { t as DEPARTMENTS } from "./departments-BNfw2Uxr.js";
import { t as DeptMark_default } from "./DeptMark-BJ0gzvDO.js";
import { n as CartLines_default, t as CartTotals_default } from "./CartTotals-D-_LAx8R.js";
import { t as Image_default } from "./Image-BhDJ_NnQ.js";
import { Fragment, computed, createBlock, createCommentVNode, createSlots, createTextVNode, createVNode, defineComponent, isRef, mergeModels, mergeProps, openBlock, ref, toDisplayString, unref, useId, useModel, useSSRContext, watch, withCtx } from "vue";
import { publicAssetsURL } from "#internal/nuxt/paths";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderSlot, ssrRenderTeleport } from "vue/server-renderer";
import { Heart, Menu, Search, ShoppingCart, User, X } from "@lucide/vue";
// app/components/store/RegionSelect.vue?vue&type=script&setup=true&lang.ts
var RegionSelect_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "RegionSelect",
	__ssrInlineRender: true,
	setup(__props) {
		const { regions, region, setRegion } = useRegion();
		useCartStore();
		const id = useId();
		return (_ctx, _push, _parent, _attrs) => {
			if (unref(regions).length > 1) {
				_push(`<label${ssrRenderAttrs(mergeProps({
					class: "region",
					for: unref(id)
				}, _attrs))} data-v-997fe783><span class="sr-only" data-v-997fe783>Region and currency</span><select${ssrRenderAttr("id", unref(id))}${ssrRenderAttr("value", unref(region)?.id)} data-v-997fe783><!--[-->`);
				ssrRenderList$2(unref(regions), (r) => {
					_push(`<option${ssrRenderAttr("value", r.id)} data-v-997fe783>${ssrInterpolate(r.name)} · ${ssrInterpolate(r.currencyCode)}</option>`);
				});
				_push(`<!--]--></select><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-997fe783><path d="m6 9 6 6 6-6" data-v-997fe783></path></svg></label>`);
			} else _push(`<!---->`);
		};
	}
});
// app/components/store/RegionSelect.vue
var _sfc_setup$7 = RegionSelect_vue_vue_type_script_setup_true_lang_default.setup;
RegionSelect_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/RegionSelect.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var RegionSelect_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(RegionSelect_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-997fe783"]]), { __name: "StoreRegionSelect" });
// \0virtual:public?%2Fimages%2Fparwani.svg
var _virtual_public__2Fimages_2Fparwani_default = publicAssetsURL("/images/parwani.svg");
// app/components/store/SiteHeader.vue?vue&type=script&setup=true&lang.ts
var SiteHeader_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SiteHeader",
	__ssrInlineRender: true,
	setup(__props) {
		const cartStore = useCartStore();
		const wishlist = useWishlistStore();
		const { session } = useUserSession();
		const route = useRoute();
		useRouter();
		const menuOpen = ref(false);
		watch(() => route.fullPath, () => menuOpen.value = false);
		const customer = computed(() => session.value?.customer ?? null);
		const firstName = computed(() => customer.value?.name?.split(" ")[0] || "Account");
		const allLinks = ["/shop", ...DEPARTMENTS.flatMap((d) => [d.to, ...d.nav.map((n) => n.to)])];
		const activeTo = computed(() => allLinks.filter((to) => route.path === to || route.path.startsWith(`${to}/`)).sort((a, b) => b.length - a.length)[0]);
		const current = (to) => activeTo.value === to ? "page" : void 0;
		const term = ref(typeof route.query.q === "string" ? route.query.q : "");
		watch(() => route.query.q, (q) => term.value = typeof q === "string" ? q : "");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			const _component_StoreRegionSelect = RegionSelect_default;
			const _component_ClientOnly = ClientOnly;
			_push(`<!--[--><div class="utility" data-v-644e9bd0><div class="utility__inner" data-v-644e9bd0>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/collections/stay-powered",
				class: "utility__deal"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Year-end deals: up to 25% off backup power`);
					else return [createTextVNode("Year-end deals: up to 25% off backup power")];
				}),
				_: 1
			}, _parent));
			_push(`<span class="utility__extra" data-v-644e9bd0>Same or next-day delivery in Accra and Tema</span><span class="utility__spacer" data-v-644e9bd0></span>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/order/lookup",
				class: "utility__link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Find an order`);
					else return [createTextVNode("Find an order")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/about#trade",
				class: "utility__link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Trade accounts`);
					else return [createTextVNode("Trade accounts")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><header class="site-header" data-v-644e9bd0><div class="island" data-v-644e9bd0><div class="island__top" data-v-644e9bd0>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/",
				class: "logo"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<img${ssrRenderAttr("src", _virtual_public__2Fimages_2Fparwani_default)} alt="Parwani" width="114" height="35" class="logo__img" fetchpriority="high" data-v-644e9bd0${_scopeId}>`);
					else return [createVNode("img", {
						src: _virtual_public__2Fimages_2Fparwani_default,
						alt: "Parwani",
						width: "114",
						height: "35",
						class: "logo__img",
						fetchpriority: "high"
					})];
				}),
				_: 1
			}, _parent));
			_push(`<form class="search" role="search" action="/shop" data-v-644e9bd0><label for="site-search" class="sr-only" data-v-644e9bd0>Search products</label>`);
			_push(ssrRenderComponent(unref(Search), {
				size: 16,
				"stroke-width": 1.8,
				class: "search__icon",
				"aria-hidden": "true"
			}, null, _parent));
			_push(`<input id="site-search"${ssrRenderAttr("value", unref(term))} type="search" name="q" placeholder="Search taps, cable, freezers, printers" autocomplete="off" enterkeyhint="search" data-v-644e9bd0><button type="submit" class="search__btn" data-v-644e9bd0>Search</button></form><div class="actions" data-v-644e9bd0>`);
			_push(ssrRenderComponent(_component_StoreRegionSelect, { class: "actions__region" }, null, _parent));
			_push(`<div class="account" data-v-644e9bd0>`);
			if (unref(customer)) _push(ssrRenderComponent(_component_NuxtLink, {
				to: "/account",
				class: "account__link"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Hi, ${ssrInterpolate(unref(firstName))}`);
					else return [createTextVNode("Hi, " + toDisplayString(unref(firstName)), 1)];
				}),
				_: 1
			}, _parent));
			else {
				_push(`<!--[-->`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/account/login",
					class: "account__link"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Sign in`);
						else return [createTextVNode("Sign in")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/account/register",
					class: "account__link account__link--quiet"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Create account`);
						else return [createTextVNode("Create account")];
					}),
					_: 1
				}, _parent));
				_push(`<!--]-->`);
			}
			_push(`</div>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: unref(customer) ? "/account" : "/account/login",
				class: "icon-btn show-sm",
				"aria-label": unref(customer) ? "Your account" : "Sign in"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(unref(User), {
						size: 18,
						"stroke-width": 1.8,
						"aria-hidden": "true"
					}, null, _parent, _scopeId));
					else return [createVNode(unref(User), {
						size: 18,
						"stroke-width": 1.8,
						"aria-hidden": "true"
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/wishlist",
				class: "icon-btn wish-link",
				"aria-label": `Wishlist, ${unref(wishlist).count} saved`
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(unref(Heart), {
							size: 18,
							"stroke-width": 1.8,
							"aria-hidden": "true"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent, _scopeId));
					} else return [createVNode(unref(Heart), {
						size: 18,
						"stroke-width": 1.8,
						"aria-hidden": "true"
					}), createVNode(_component_ClientOnly, null, {
						default: withCtx(() => [unref(wishlist).count ? (openBlock(), createBlock("span", {
							key: 0,
							class: "wish-link__count num",
							"aria-hidden": "true"
						}, toDisplayString(unref(wishlist).count), 1)) : createCommentVNode("", true)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`<button type="button" class="cart-key"${ssrRenderAttr("aria-label", `Cart, ${unref(cartStore).count} items`)} data-v-644e9bd0>`);
			_push(ssrRenderComponent(unref(ShoppingCart), {
				size: 16,
				"stroke-width": 2,
				"aria-hidden": "true"
			}, null, _parent));
			_push(`<span class="num" data-v-644e9bd0>${ssrInterpolate(unref(cartStore).count)}</span></button><button type="button" class="icon-btn show-sm"${ssrRenderAttr("aria-expanded", unref(menuOpen))} aria-controls="mobile-menu"${ssrRenderAttr("aria-label", unref(menuOpen) ? "Close menu" : "Open menu")} data-v-644e9bd0>`);
			if (unref(menuOpen)) _push(ssrRenderComponent(unref(X), {
				size: 18,
				"stroke-width": 1.8,
				"aria-hidden": "true"
			}, null, _parent));
			else _push(ssrRenderComponent(unref(Menu), {
				size: 18,
				"stroke-width": 1.8,
				"aria-hidden": "true"
			}, null, _parent));
			_push(`</button></div></div><nav class="cats" aria-label="Categories" data-v-644e9bd0>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/shop",
				class: ["cats__link", { "is-active": unref(activeTo) === "/shop" }],
				"aria-current": current("/shop")
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Shop all`);
					else return [createTextVNode("Shop all")];
				}),
				_: 1
			}, _parent));
			_push(`<!--[-->`);
			ssrRenderList$2("DEPARTMENTS" in _ctx ? _ctx.DEPARTMENTS : unref(DEPARTMENTS), (d) => {
				_push(`<div class="${ssrRenderClass([`cats__dept--${d.handle}`, "cats__dept"])}" data-v-644e9bd0>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: d.to,
					class: ["cats__dept-name", { "is-active": unref(activeTo) === d.to }],
					"aria-current": current(d.to)
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<img${ssrRenderAttr("src", d.logo.src)}${ssrRenderAttr("alt", d.name)}${ssrRenderAttr("width", d.logo.width)}${ssrRenderAttr("height", d.logo.height)} class="cats__logo" data-v-644e9bd0${_scopeId}>`);
						else return [createVNode("img", {
							src: d.logo.src,
							alt: d.name,
							width: d.logo.width,
							height: d.logo.height,
							class: "cats__logo"
						}, null, 8, [
							"src",
							"alt",
							"width",
							"height"
						])];
					}),
					_: 2
				}, _parent));
				_push(`<!--[-->`);
				ssrRenderList$2(d.nav, (n) => {
					_push(ssrRenderComponent(_component_NuxtLink, {
						key: n.to,
						to: n.to,
						class: ["cats__link", { "is-active": unref(activeTo) === n.to }],
						"aria-current": current(n.to)
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(n.label)}`);
							else return [createTextVNode(toDisplayString(n.label), 1)];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
			});
			_push(`<!--]--></nav>`);
			if (unref(menuOpen)) {
				_push(`<div id="mobile-menu" class="mobile-menu" data-v-644e9bd0>`);
				if (unref(customer)) _push(ssrRenderComponent(_component_NuxtLink, {
					to: "/account",
					class: "mobile-menu__link"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Your account`);
						else return [createTextVNode("Your account")];
					}),
					_: 1
				}, _parent));
				else {
					_push(`<!--[-->`);
					_push(ssrRenderComponent(_component_NuxtLink, {
						to: "/account/login",
						class: "mobile-menu__link"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`Sign in`);
							else return [createTextVNode("Sign in")];
						}),
						_: 1
					}, _parent));
					_push(ssrRenderComponent(_component_NuxtLink, {
						to: "/account/register",
						class: "mobile-menu__link"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`Create account`);
							else return [createTextVNode("Create account")];
						}),
						_: 1
					}, _parent));
					_push(`<!--]-->`);
				}
				_push(`<!--[-->`);
				ssrRenderList$2("DEPARTMENTS" in _ctx ? _ctx.DEPARTMENTS : unref(DEPARTMENTS), (d) => {
					_push(ssrRenderComponent(_component_NuxtLink, {
						key: d.handle,
						to: d.to,
						class: "mobile-menu__link mobile-menu__dept"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<img${ssrRenderAttr("src", d.logo.src)}${ssrRenderAttr("alt", d.name)}${ssrRenderAttr("width", d.logo.width)}${ssrRenderAttr("height", d.logo.height)} class="mobile-menu__logo" data-v-644e9bd0${_scopeId}><span class="mobile-menu__note" data-v-644e9bd0${_scopeId}>${ssrInterpolate(d.short)}</span>`);
							else return [createVNode("img", {
								src: d.logo.src,
								alt: d.name,
								width: d.logo.width,
								height: d.logo.height,
								class: "mobile-menu__logo"
							}, null, 8, [
								"src",
								"alt",
								"width",
								"height"
							]), createVNode("span", { class: "mobile-menu__note" }, toDisplayString(d.short), 1)];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]-->`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/order/lookup",
					class: "mobile-menu__link"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Find an order`);
						else return [createTextVNode("Find an order")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/about#trade",
					class: "mobile-menu__link"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Trade accounts`);
						else return [createTextVNode("Trade accounts")];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: "/about",
					class: "mobile-menu__link"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`About`);
						else return [createTextVNode("About")];
					}),
					_: 1
				}, _parent));
				_push(`<div class="mobile-menu__region" data-v-644e9bd0>`);
				_push(ssrRenderComponent(_component_StoreRegionSelect, null, null, _parent));
				_push(`</div></div>`);
			} else _push(`<!---->`);
			_push(`</div></header><!--]-->`);
		};
	}
});
// app/components/store/SiteHeader.vue
var _sfc_setup$6 = SiteHeader_vue_vue_type_script_setup_true_lang_default.setup;
SiteHeader_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/SiteHeader.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var SiteHeader_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(SiteHeader_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-644e9bd0"]]), { __name: "StoreSiteHeader" });
// app/components/store/SiteFooter.vue?vue&type=script&setup=true&lang.ts
var SiteFooter_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SiteFooter",
	__ssrInlineRender: true,
	setup(__props) {
		const { region } = useRegion();
		const year = (/* @__PURE__ */ new Date()).getFullYear();
		const [casaSanitro, electrowe] = DEPARTMENTS;
		const columns = [
			{
				title: "Casa Sanitro",
				department: casaSanitro,
				links: [
					{
						to: casaSanitro.to,
						label: "Shop Casa Sanitro"
					},
					...casaSanitro.sections.map((s) => ({
						to: s.to,
						label: s.label
					})),
					{
						to: "/collections/trade-essentials",
						label: "Trade Essentials"
					},
					{
						to: "/about#trade",
						label: "Trade accounts"
					}
				]
			},
			{
				title: "Electrowe",
				department: electrowe,
				links: [
					{
						to: electrowe.to,
						label: "Shop Electrowe"
					},
					...electrowe.nav.slice(0, 3),
					{
						to: "/collections/stay-powered",
						label: "Stay Powered"
					}
				]
			},
			{
				title: "Help",
				links: [
					{
						to: "/account",
						label: "Your account"
					},
					{
						to: "/order/lookup",
						label: "Find an order"
					},
					{
						to: "/about#delivery",
						label: "Delivery"
					},
					{
						to: "/about#returns",
						label: "Returns & warranty"
					}
				]
			},
			{
				title: "Parwani",
				links: [
					{
						to: "/about",
						label: "About us"
					},
					{
						to: "/about#installation",
						label: "Installation"
					},
					{
						to: "/about#visit",
						label: "Visit us"
					},
					{
						to: "/about#contact",
						label: "Contact"
					}
				]
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			const _component_StoreDeptMark = DeptMark_default;
			_push(`<footer${ssrRenderAttrs(mergeProps({ class: "site-footer" }, _attrs))} data-v-02865121><div class="veil" data-v-02865121><div class="site-footer__inner" data-v-02865121><div class="footer-brand" data-v-02865121>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/",
				class: "wordmark"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<img${ssrRenderAttr("src", _virtual_public__2Fimages_2Fparwani_default)} alt="Parwani" width="130" height="40" loading="lazy" data-v-02865121${_scopeId}>`);
					else return [createVNode("img", {
						src: _virtual_public__2Fimages_2Fparwani_default,
						alt: "Parwani",
						width: "130",
						height: "40",
						loading: "lazy"
					})];
				}),
				_: 1
			}, _parent));
			_push(`<p class="footer-brand__text" data-v-02865121>One store, two departments: Casa Sanitro for plumbing and electrical, Electrowe for electronics and appliances.</p><p class="footer-brand__note" data-v-02865121>Trade counter in Tema, showroom in Osu</p></div><!--[-->`);
			ssrRenderList$2(columns, (c) => {
				_push(`<nav class="footer-col"${ssrRenderAttr("aria-label", c.title)} data-v-02865121><p class="${ssrRenderClass([c.department ? `footer-col__title--${c.department.handle}` : void 0, "footer-col__title"])}" data-v-02865121>`);
				if (c.department) _push(ssrRenderComponent(_component_StoreDeptMark, {
					department: c.department,
					size: 18
				}, null, _parent));
				else _push(`<!---->`);
				_push(` ${ssrInterpolate(c.title)}</p><ul data-v-02865121><!--[-->`);
				ssrRenderList$2(c.links, (l) => {
					_push(`<li data-v-02865121>`);
					_push(ssrRenderComponent(_component_NuxtLink, { to: l.to }, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(l.label)}`);
							else return [createTextVNode(toDisplayString(l.label), 1)];
						}),
						_: 2
					}, _parent));
					_push(`</li>`);
				});
				_push(`<!--]--></ul></nav>`);
			});
			_push(`<!--]--></div><div class="legal" data-v-02865121><span data-v-02865121>© ${ssrInterpolate(unref(year))} Parwani</span>`);
			if (unref(region)) _push(`<span data-v-02865121>${ssrInterpolate(unref(region).name)}, ${ssrInterpolate(unref(region).currencyCode)}</span>`);
			else _push(`<!---->`);
			_push(`<span class="spacer" data-v-02865121></span>`);
			_push(ssrRenderComponent(_component_NuxtLink, { to: "/about#terms" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Terms`);
					else return [createTextVNode("Terms")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_NuxtLink, { to: "/about#privacy" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Privacy`);
					else return [createTextVNode("Privacy")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></footer>`);
		};
	}
});
// app/components/store/SiteFooter.vue
var _sfc_setup$5 = SiteFooter_vue_vue_type_script_setup_true_lang_default.setup;
SiteFooter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/SiteFooter.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var SiteFooter_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(SiteFooter_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-02865121"]]), { __name: "StoreSiteFooter" });
// app/components/ui/Drawer.vue?vue&type=script&setup=true&lang.ts
var Drawer_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Drawer",
	__ssrInlineRender: true,
	props: /*@__PURE__*/ mergeModels({
		title: {},
		side: {}
	}, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: ["update:open"],
	setup(__props) {
		const open = useModel(__props, "open");
		const titleId = useId();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_UiButton = Button_default;
			ssrRenderTeleport(_push, (_push) => {
				if (open.value) {
					_push(`<div class="ui-drawer-root"${ssrRenderAttr("data-side", __props.side ?? "right")} data-v-8bd2de8f><div class="ui-drawer__scrim" aria-hidden="true" data-v-8bd2de8f></div><aside class="ui-drawer" role="dialog" aria-modal="true"${ssrRenderAttr("aria-labelledby", unref(titleId))} data-v-8bd2de8f><header class="ui-drawer__head" data-v-8bd2de8f><h2${ssrRenderAttr("id", unref(titleId))} class="ui-drawer__title" data-v-8bd2de8f>${ssrInterpolate(__props.title)}</h2>`);
					_push(ssrRenderComponent(_component_UiButton, {
						variant: "ghost",
						size: "sm",
						icon: "",
						"aria-label": "Close",
						onClick: ($event) => open.value = false
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-8bd2de8f${_scopeId}><path d="M18 6 6 18M6 6l12 12" data-v-8bd2de8f${_scopeId}></path></svg>`);
							else return [(openBlock(), createBlock("svg", {
								width: "14",
								height: "14",
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								"stroke-width": "1.8",
								"aria-hidden": "true"
							}, [createVNode("path", { d: "M18 6 6 18M6 6l12 12" })]))];
						}),
						_: 1
					}, _parent));
					_push(`</header><div class="ui-drawer__body" data-v-8bd2de8f>`);
					ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
					_push(`</div>`);
					if (_ctx.$slots.footer) {
						_push(`<footer class="ui-drawer__foot" data-v-8bd2de8f>`);
						ssrRenderSlot(_ctx.$slots, "footer", {}, null, _push, _parent);
						_push(`</footer>`);
					} else _push(`<!---->`);
					_push(`</aside></div>`);
				} else _push(`<!---->`);
			}, "body", false, _parent);
		};
	}
});
// app/components/ui/Drawer.vue
var _sfc_setup$4 = Drawer_vue_vue_type_script_setup_true_lang_default.setup;
Drawer_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/Drawer.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var Drawer_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(Drawer_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8bd2de8f"]]), { __name: "UiDrawer" });
// app/components/store/CartDrawer.vue?vue&type=script&setup=true&lang.ts
var CartDrawer_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CartDrawer",
	__ssrInlineRender: true,
	setup(__props) {
		const cartStore = useCartStore();
		const open = computed({
			get: () => cartStore.drawerOpen,
			set: (v) => cartStore.drawerOpen = v
		});
		const route = useRoute();
		watch(() => route.fullPath, () => cartStore.drawerOpen = false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_UiDrawer = Drawer_default;
			const _component_StoreCartLines = CartLines_default;
			const _component_UiButton = Button_default;
			const _component_StoreCartTotals = CartTotals_default;
			_push(ssrRenderComponent(_component_UiDrawer, mergeProps({
				open: unref(open),
				"onUpdate:open": ($event) => isRef(open) ? open.value = $event : null,
				title: `Cart · ${unref(cartStore).count}`
			}, _attrs), createSlots({
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="stack" style="--stack-gap:16px;" data-v-9241b841${_scopeId}>`);
						if (unref(cartStore).error) _push(`<p class="text-danger" role="alert" data-v-9241b841${_scopeId}>${ssrInterpolate(unref(cartStore).error)}</p>`);
						else _push(`<!---->`);
						if (unref(cartStore).count) _push(ssrRenderComponent(_component_StoreCartLines, { compact: "" }, null, _parent, _scopeId));
						else {
							_push(`<div class="empty" data-v-9241b841${_scopeId}><p data-v-9241b841${_scopeId}>Your cart is empty.</p>`);
							_push(ssrRenderComponent(_component_UiButton, {
								variant: "secondary",
								to: "/shop",
								onClick: ($event) => open.value = false
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`Browse the shop`);
									else return [createTextVNode("Browse the shop")];
								}),
								_: 1
							}, _parent, _scopeId));
							_push(`</div>`);
						}
						if (unref(cartStore).count) _push(ssrRenderComponent(_component_StoreCartTotals, null, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(`</div>`);
					} else return [createVNode("div", {
						class: "stack",
						style: { "--stack-gap": "16px" }
					}, [
						unref(cartStore).error ? (openBlock(), createBlock("p", {
							key: 0,
							class: "text-danger",
							role: "alert"
						}, toDisplayString(unref(cartStore).error), 1)) : createCommentVNode("", true),
						unref(cartStore).count ? (openBlock(), createBlock(_component_StoreCartLines, {
							key: 1,
							compact: ""
						})) : (openBlock(), createBlock("div", {
							key: 2,
							class: "empty"
						}, [createVNode("p", null, "Your cart is empty."), createVNode(_component_UiButton, {
							variant: "secondary",
							to: "/shop",
							onClick: ($event) => open.value = false
						}, {
							default: withCtx(() => [createTextVNode("Browse the shop")]),
							_: 1
						}, 8, ["onClick"])])),
						unref(cartStore).count ? (openBlock(), createBlock(_component_StoreCartTotals, { key: 3 })) : createCommentVNode("", true)
					])];
				}),
				_: 2
			}, [unref(cartStore).count ? {
				name: "footer",
				fn: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="foot" data-v-9241b841${_scopeId}>`);
						_push(ssrRenderComponent(_component_UiButton, {
							to: "/cart",
							block: ""
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`View cart`);
								else return [createTextVNode("View cart")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_UiButton, {
							variant: "primary",
							to: "/checkout",
							block: ""
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`Checkout`);
								else return [createTextVNode("Checkout")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
					} else return [createVNode("div", { class: "foot" }, [createVNode(_component_UiButton, {
						to: "/cart",
						block: ""
					}, {
						default: withCtx(() => [createTextVNode("View cart")]),
						_: 1
					}), createVNode(_component_UiButton, {
						variant: "primary",
						to: "/checkout",
						block: ""
					}, {
						default: withCtx(() => [createTextVNode("Checkout")]),
						_: 1
					})])];
				}),
				key: "0"
			} : void 0]), _parent));
		};
	}
});
// app/components/store/CartDrawer.vue
var _sfc_setup$3 = CartDrawer_vue_vue_type_script_setup_true_lang_default.setup;
CartDrawer_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/CartDrawer.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var CartDrawer_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(CartDrawer_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9241b841"]]), { __name: "StoreCartDrawer" });
// app/components/ui/Dialog.vue?vue&type=script&setup=true&lang.ts
var Dialog_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Dialog",
	__ssrInlineRender: true,
	props: /*@__PURE__*/ mergeModels({
		title: {},
		description: {},
		width: {}
	}, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: ["update:open"],
	setup(__props) {
		const open = useModel(__props, "open");
		const dialogRef = ref(null);
		const titleId = useId();
		watch(open, (v) => {
			const el = dialogRef.value;
			if (!el) return;
			if (v && !el.open) el.showModal();
			if (!v && el.open) el.close();
		}, { flush: "post" });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_UiButton = Button_default;
			_push(`<dialog${ssrRenderAttrs(mergeProps({
				ref_key: "dialogRef",
				ref: dialogRef,
				class: "ui-dialog",
				"aria-labelledby": unref(titleId),
				style: { width: __props.width ?? "480px" }
			}, _attrs))} data-v-80e73b69><div class="ui-dialog__inner" data-v-80e73b69><header class="ui-dialog__head" data-v-80e73b69><div data-v-80e73b69><h2${ssrRenderAttr("id", unref(titleId))} class="ui-dialog__title" data-v-80e73b69>${ssrInterpolate(__props.title)}</h2>`);
			if (__props.description) _push(`<p class="meta" data-v-80e73b69>${ssrInterpolate(__props.description)}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
			_push(ssrRenderComponent(_component_UiButton, {
				variant: "ghost",
				size: "sm",
				icon: "",
				"aria-label": "Close dialog",
				onClick: ($event) => open.value = false
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-80e73b69${_scopeId}><path d="M18 6 6 18M6 6l12 12" data-v-80e73b69${_scopeId}></path></svg>`);
					else return [(openBlock(), createBlock("svg", {
						width: "14",
						height: "14",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "1.8",
						"aria-hidden": "true"
					}, [createVNode("path", { d: "M18 6 6 18M6 6l12 12" })]))];
				}),
				_: 1
			}, _parent));
			_push(`</header><div class="ui-dialog__body" data-v-80e73b69>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
			if (_ctx.$slots.footer) {
				_push(`<footer class="ui-dialog__foot" data-v-80e73b69>`);
				ssrRenderSlot(_ctx.$slots, "footer", {}, null, _push, _parent);
				_push(`</footer>`);
			} else _push(`<!---->`);
			_push(`</div></dialog>`);
		};
	}
});
// app/components/ui/Dialog.vue
var _sfc_setup$2 = Dialog_vue_vue_type_script_setup_true_lang_default.setup;
Dialog_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/Dialog.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Dialog_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(Dialog_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-80e73b69"]]), { __name: "UiDialog" });
// app/components/store/QuickAdd.vue?vue&type=script&setup=true&lang.ts
/** Option picker for "Add to cart" on product cards; opened by the quick-add store. */
var QuickAdd_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "QuickAdd",
	__ssrInlineRender: true,
	setup(__props) {
		const quick = useQuickAddStore();
		const cartStore = useCartStore();
		const { regionQuery } = useRegion();
		const selected = ref({});
		const adding = ref(false);
		const error = ref("");
		const product = computed(() => quick.product);
		watch(product, (p) => {
			error.value = "";
			const first = p?.variants.find((v) => v.inStock) ?? p?.variants[0];
			selected.value = first ? { ...first.options } : {};
		});
		const variant = computed(() => product.value?.variants.find((v) => product.value.options.every((o) => v.options[o.title] === selected.value[o.title])));
		function valueState(title, value) {
			const p = product.value;
			if (!p) return "none";
			const matches = p.variants.filter((v) => v.options[title] === value && p.options.every((o) => o.title === title || v.options[o.title] === selected.value[o.title]));
			if (!matches.length) return "none";
			return matches.some((v) => v.inStock) ? "available" : "sold_out";
		}
		async function add() {
			if (!variant.value) return;
			adding.value = true;
			error.value = "";
			try {
				await cartStore.add(variant.value.id, 1, regionQuery.value);
				quick.open = false;
			} catch (err) {
				error.value = apiErrorMessage(err, "Could not add to cart");
			} finally {
				adding.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_UiDialog = Dialog_default;
			const _component_StoreImage = Image_default;
			const _component_StorePrice = Price_default;
			const _component_UiButton = Button_default;
			_push(ssrRenderComponent(_component_UiDialog, mergeProps({
				open: unref(quick).open,
				"onUpdate:open": ($event) => unref(quick).open = $event,
				title: unref(product) ? `Choose options: ${unref(product).title}` : "Choose options",
				width: "440px"
			}, _attrs), {
				footer: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_UiButton, {
							to: unref(product) ? `/products/${unref(product).handle}` : void 0,
							onClick: ($event) => unref(quick).open = false
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`View details`);
								else return [createTextVNode("View details")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_UiButton, {
							variant: "primary",
							loading: unref(adding),
							disabled: !unref(variant) || !unref(variant).inStock || !unref(variant).price,
							onClick: add
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(!unref(variant) ? "Unavailable" : !unref(variant).inStock ? "Sold out" : "Add to cart")}`);
								else return [createTextVNode(toDisplayString(!unref(variant) ? "Unavailable" : !unref(variant).inStock ? "Sold out" : "Add to cart"), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(_component_UiButton, {
						to: unref(product) ? `/products/${unref(product).handle}` : void 0,
						onClick: ($event) => unref(quick).open = false
					}, {
						default: withCtx(() => [createTextVNode("View details")]),
						_: 1
					}, 8, ["to", "onClick"]), createVNode(_component_UiButton, {
						variant: "primary",
						loading: unref(adding),
						disabled: !unref(variant) || !unref(variant).inStock || !unref(variant).price,
						onClick: add
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(!unref(variant) ? "Unavailable" : !unref(variant).inStock ? "Sold out" : "Add to cart"), 1)]),
						_: 1
					}, 8, ["loading", "disabled"])];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (unref(product)) {
							_push(`<div class="qa" data-v-462a0020${_scopeId}><div class="qa__head" data-v-462a0020${_scopeId}>`);
							_push(ssrRenderComponent(_component_StoreImage, {
								src: unref(product).thumbnail,
								alt: unref(product).title,
								seed: unref(product).handle,
								ratio: "1",
								sizes: "80px",
								class: "qa__img"
							}, null, _parent, _scopeId));
							_push(`<div data-v-462a0020${_scopeId}><p class="qa__title" data-v-462a0020${_scopeId}>${ssrInterpolate(unref(product).title)}</p><p class="qa__price" data-v-462a0020${_scopeId}>`);
							_push(ssrRenderComponent(_component_StorePrice, { price: unref(variant)?.price ?? null }, null, _parent, _scopeId));
							_push(`</p></div></div><!--[-->`);
							ssrRenderList$2(unref(product).options, (o) => {
								_push(`<fieldset class="qa__opt" data-v-462a0020${_scopeId}><legend data-v-462a0020${_scopeId}>${ssrInterpolate(o.title)}</legend><div class="qa__values" role="radiogroup"${ssrRenderAttr("aria-label", o.title)} data-v-462a0020${_scopeId}><!--[-->`);
								ssrRenderList$2(o.values, (v) => {
									_push(`<button type="button" role="radio" class="${ssrRenderClass([{
										"is-selected": unref(selected)[o.title] === v,
										"is-soldout": valueState(o.title, v) === "sold_out"
									}, "qa__value"])}"${ssrRenderAttr("aria-checked", unref(selected)[o.title] === v)}${ssrIncludeBooleanAttr(valueState(o.title, v) === "none") ? " disabled" : ""} data-v-462a0020${_scopeId}>${ssrInterpolate(v)}</button>`);
								});
								_push(`<!--]--></div></fieldset>`);
							});
							_push(`<!--]-->`);
							if (unref(error)) _push(`<p class="qa__error" role="alert" data-v-462a0020${_scopeId}>${ssrInterpolate(unref(error))}</p>`);
							else _push(`<!---->`);
							_push(`</div>`);
						} else _push(`<!---->`);
					} else return [unref(product) ? (openBlock(), createBlock("div", {
						key: 0,
						class: "qa"
					}, [
						createVNode("div", { class: "qa__head" }, [createVNode(_component_StoreImage, {
							src: unref(product).thumbnail,
							alt: unref(product).title,
							seed: unref(product).handle,
							ratio: "1",
							sizes: "80px",
							class: "qa__img"
						}, null, 8, [
							"src",
							"alt",
							"seed"
						]), createVNode("div", null, [createVNode("p", { class: "qa__title" }, toDisplayString(unref(product).title), 1), createVNode("p", { class: "qa__price" }, [createVNode(_component_StorePrice, { price: unref(variant)?.price ?? null }, null, 8, ["price"])])])]),
						(openBlock(true), createBlock(Fragment, null, renderList$2(unref(product).options, (o) => {
							return openBlock(), createBlock("fieldset", {
								key: o.title,
								class: "qa__opt"
							}, [createVNode("legend", null, toDisplayString(o.title), 1), createVNode("div", {
								class: "qa__values",
								role: "radiogroup",
								"aria-label": o.title
							}, [(openBlock(true), createBlock(Fragment, null, renderList$2(o.values, (v) => {
								return openBlock(), createBlock("button", {
									key: v,
									type: "button",
									role: "radio",
									class: ["qa__value", {
										"is-selected": unref(selected)[o.title] === v,
										"is-soldout": valueState(o.title, v) === "sold_out"
									}],
									"aria-checked": unref(selected)[o.title] === v,
									disabled: valueState(o.title, v) === "none",
									onClick: ($event) => unref(selected)[o.title] = v
								}, toDisplayString(v), 11, [
									"aria-checked",
									"disabled",
									"onClick"
								]);
							}), 128))], 8, ["aria-label"])]);
						}), 128)),
						unref(error) ? (openBlock(), createBlock("p", {
							key: 0,
							class: "qa__error",
							role: "alert"
						}, toDisplayString(unref(error)), 1)) : createCommentVNode("", true)
					])) : createCommentVNode("", true)];
				}),
				_: 1
			}, _parent));
		};
	}
});
// app/components/store/QuickAdd.vue
var _sfc_setup$1 = QuickAdd_vue_vue_type_script_setup_true_lang_default.setup;
QuickAdd_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/QuickAdd.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var QuickAdd_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(QuickAdd_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-462a0020"]]), { __name: "StoreQuickAdd" });
// app/layouts/default.vue
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_StoreSiteHeader = SiteHeader_default;
	const _component_StoreSiteFooter = SiteFooter_default;
	const _component_StoreCartDrawer = CartDrawer_default;
	const _component_StoreQuickAdd = QuickAdd_default;
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "site" }, _attrs))} data-v-3bbe0a9e><a href="#main" class="skip-link" data-v-3bbe0a9e>Skip to content</a>`);
	_push(ssrRenderComponent(_component_StoreSiteHeader, null, null, _parent));
	_push(`<main id="main" class="site-main" data-v-3bbe0a9e>`);
	ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
	_push(`</main>`);
	_push(ssrRenderComponent(_component_StoreSiteFooter, null, null, _parent));
	_push(ssrRenderComponent(_component_StoreCartDrawer, null, null, _parent));
	_push(ssrRenderComponent(_component_StoreQuickAdd, null, null, _parent));
	_push(`</div>`);
}
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var default_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-3bbe0a9e"]]);
export { default_default as default };

//# sourceMappingURL=default-CaiA9fKL.js.map