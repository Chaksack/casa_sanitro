import { n as _plugin_vue_export_helper_default, t as Button_default } from "../server.mjs";
import { n as CartLines_default, t as CartTotals_default } from "./CartTotals-D-_LAx8R.js";
import { t as Input_default } from "./Input-7YGn3pe3.js";
import { n as useSeoMeta } from "./head-CbMC8159.js";
import { t as useCartStore } from "./cart-6j_NexQh.js";
import { n as ssrRenderList$2 } from "./render-list-DjFtv9NZ.js";
import { createTextVNode, defineComponent, isRef, mergeProps, ref, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
// app/pages/cart.vue?vue&type=script&setup=true&lang.ts
var cart_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "cart",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta({
			title: "Cart · Parwani",
			robots: "noindex"
		});
		const cartStore = useCartStore();
		const code = ref("");
		const codeError = ref("");
		const loaded = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_UiButton = Button_default;
			const _component_StoreCartLines = CartLines_default;
			const _component_UiInput = Input_default;
			const _component_StoreCartTotals = CartTotals_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "cart-page" }, _attrs))} data-v-ed8c983c><h1 class="section-heading" data-v-ed8c983c>Cart</h1>`);
			if (unref(cartStore).notice) _push(`<p class="notice" role="status" data-v-ed8c983c>${ssrInterpolate(unref(cartStore).notice)}</p>`);
			else _push(`<!---->`);
			if (!unref(loaded)) _push(`<div class="meta" data-v-ed8c983c>Loading your cart…</div>`);
			else if (!unref(cartStore).count) {
				_push(`<div class="empty" data-v-ed8c983c><p class="lead heading-second" data-v-ed8c983c>Your cart is empty.</p>`);
				_push(ssrRenderComponent(_component_UiButton, {
					variant: "primary",
					to: "/shop"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Shop now`);
						else return [createTextVNode("Shop now")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else {
				_push(`<div class="cart-grid" data-v-ed8c983c><section aria-label="Items" data-v-ed8c983c>`);
				if (unref(cartStore).error) _push(`<p class="text-danger" role="alert" data-v-ed8c983c>${ssrInterpolate(unref(cartStore).error)}</p>`);
				else _push(`<!---->`);
				_push(ssrRenderComponent(_component_StoreCartLines, null, null, _parent));
				_push(`</section><aside class="summary" aria-label="Order summary" data-v-ed8c983c><h2 class="lead" data-v-ed8c983c>Summary</h2><form class="promo" data-v-ed8c983c>`);
				_push(ssrRenderComponent(_component_UiInput, {
					modelValue: unref(code),
					"onUpdate:modelValue": ($event) => isRef(code) ? code.value = $event : null,
					label: "Promo code",
					placeholder: "PARWANI10",
					mono: "",
					error: unref(codeError) || void 0
				}, null, _parent));
				_push(ssrRenderComponent(_component_UiButton, {
					type: "submit",
					loading: unref(cartStore).busy
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Apply`);
						else return [createTextVNode("Apply")];
					}),
					_: 1
				}, _parent));
				_push(`</form>`);
				if (unref(cartStore).cart?.promotions.length) {
					_push(`<ul class="codes" data-v-ed8c983c><!--[-->`);
					ssrRenderList$2(unref(cartStore).cart.promotions, (p) => {
						_push(`<li data-v-ed8c983c><span class="mono" data-v-ed8c983c>${ssrInterpolate(p.code)}</span>`);
						if (!p.isAutomatic) _push(`<button type="button" class="link-btn"${ssrRenderAttr("aria-label", `Remove code ${p.code}`)} data-v-ed8c983c>Remove</button>`);
						else _push(`<!---->`);
						_push(`</li>`);
					});
					_push(`<!--]--></ul>`);
				} else _push(`<!---->`);
				_push(ssrRenderComponent(_component_StoreCartTotals, { "show-shipping": "" }, null, _parent));
				_push(ssrRenderComponent(_component_UiButton, {
					variant: "primary",
					block: "",
					to: "/checkout"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Checkout`);
						else return [createTextVNode("Checkout")];
					}),
					_: 1
				}, _parent));
				_push(`<p class="meta" data-v-ed8c983c>Taxes are included for Ghana, UK and EU orders. Shipping is chosen at checkout.</p></aside></div>`);
			}
			_push(`</div>`);
		};
	}
});
// app/pages/cart.vue
var _sfc_setup = cart_vue_vue_type_script_setup_true_lang_default.setup;
cart_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/cart.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var cart_default = /*#__PURE__*/ _plugin_vue_export_helper_default(cart_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ed8c983c"]]);
export { cart_default as default };

//# sourceMappingURL=cart-BvHrWbst.js.map