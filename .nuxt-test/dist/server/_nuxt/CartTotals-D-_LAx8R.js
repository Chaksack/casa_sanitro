import { n as ssrRenderList$2, r as NuxtLink } from "./render-list-DjFtv9NZ.js";
import { n as _plugin_vue_export_helper_default } from "../server.mjs";
import { t as Image_default } from "./Image-BhDJ_NnQ.js";
import { t as useCartStore } from "./cart-6j_NexQh.js";
import { t as QuantityStepper_default } from "./QuantityStepper-CkEJdxN2.js";
import { computed, createTextVNode, createVNode, defineComponent, mergeProps, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { formatMoney } from "/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/shared//utils/money";
// app/components/store/CartLines.vue?vue&type=script&setup=true&lang.ts
var CartLines_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CartLines",
	__ssrInlineRender: true,
	props: { compact: { type: Boolean } },
	setup(__props) {
		const cartStore = useCartStore();
		const cart = computed(() => cartStore.cart);
		async function setQty(lineId, q) {
			try {
				await cartStore.update(lineId, q);
			} catch {}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			const _component_StoreImage = Image_default;
			const _component_StoreQuantityStepper = QuantityStepper_default;
			if (unref(cart)?.items.length) {
				_push(`<ul${ssrRenderAttrs(mergeProps({ class: ["lines", { compact: __props.compact }] }, _attrs))} data-v-0ba20ed3><!--[-->`);
				ssrRenderList$2(unref(cart).items, (item) => {
					_push(`<li class="line" data-v-0ba20ed3>`);
					_push(ssrRenderComponent(_component_NuxtLink, {
						to: `/products/${item.productHandle}`,
						class: "line__img",
						tabindex: "-1",
						"aria-hidden": "true"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(_component_StoreImage, {
								src: item.thumbnail,
								alt: item.title,
								seed: item.productHandle ?? item.title,
								ratio: "1",
								sizes: "96px"
							}, null, _parent, _scopeId));
							else return [createVNode(_component_StoreImage, {
								src: item.thumbnail,
								alt: item.title,
								seed: item.productHandle ?? item.title,
								ratio: "1",
								sizes: "96px"
							}, null, 8, [
								"src",
								"alt",
								"seed"
							])];
						}),
						_: 2
					}, _parent));
					_push(`<div class="line__body" data-v-0ba20ed3><div class="line__top" data-v-0ba20ed3><div data-v-0ba20ed3>`);
					_push(ssrRenderComponent(_component_NuxtLink, {
						to: `/products/${item.productHandle}`,
						class: "line__title"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(item.title)}`);
							else return [createTextVNode(toDisplayString(item.title), 1)];
						}),
						_: 2
					}, _parent));
					_push(`<p class="meta" data-v-0ba20ed3>${ssrInterpolate(item.variantTitle)}</p></div><span class="num" data-v-0ba20ed3>${ssrInterpolate(unref(formatMoney)(item.total, unref(cart).currencyCode))}</span></div><div class="line__bottom" data-v-0ba20ed3>`);
					_push(ssrRenderComponent(_component_StoreQuantityStepper, {
						"model-value": item.quantity,
						label: `quantity of ${item.title}`,
						size: "sm",
						disabled: unref(cartStore).busy,
						"onUpdate:modelValue": ($event) => setQty(item.id, $event)
					}, null, _parent));
					_push(`<span class="meta num" data-v-0ba20ed3>${ssrInterpolate(unref(formatMoney)(item.unitPrice, unref(cart).currencyCode))} each</span><button type="button" class="line__remove"${ssrIncludeBooleanAttr(unref(cartStore).busy) ? " disabled" : ""} data-v-0ba20ed3>Remove</button></div>`);
					if (item.discountTotal) _push(`<p class="meta text-ok" data-v-0ba20ed3>Saved ${ssrInterpolate(unref(formatMoney)(item.discountTotal, unref(cart).currencyCode))}</p>`);
					else _push(`<!---->`);
					_push(`</div></li>`);
				});
				_push(`<!--]--></ul>`);
			} else _push(`<!---->`);
		};
	}
});
// app/components/store/CartLines.vue
var _sfc_setup$1 = CartLines_vue_vue_type_script_setup_true_lang_default.setup;
CartLines_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/CartLines.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var CartLines_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(CartLines_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-0ba20ed3"]]), { __name: "StoreCartLines" });
// app/components/store/CartTotals.vue?vue&type=script&setup=true&lang.ts
var CartTotals_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CartTotals",
	__ssrInlineRender: true,
	props: { showShipping: { type: Boolean } },
	setup(__props) {
		const cartStore = useCartStore();
		const cart = computed(() => cartStore.cart);
		const fmt = (n) => formatMoney(n, cart.value?.currencyCode ?? "GHS");
		return (_ctx, _push, _parent, _attrs) => {
			if (unref(cart)) {
				_push(`<dl${ssrRenderAttrs(mergeProps({ class: "dl" }, _attrs))}><dt>Subtotal</dt><dd>${ssrInterpolate(fmt(unref(cart).totals.itemSubtotal))}</dd><!--[-->`);
				ssrRenderList$2(unref(cart).promotions, (p) => {
					_push(`<!--[--><dt>Discount <span class="mono">${ssrInterpolate(p.code)}</span></dt><dd class="text-ok">−${ssrInterpolate(fmt(p.amount))}</dd><!--]-->`);
				});
				_push(`<!--]-->`);
				if (__props.showShipping) _push(`<!--[--><dt>Shipping</dt><dd>${ssrInterpolate(unref(cart).shippingMethods.length ? fmt(unref(cart).totals.shippingTotal) : "Calculated at checkout")}</dd><!--]-->`);
				else _push(`<!---->`);
				_push(`<dt>Tax${ssrInterpolate(unref(cart).region.taxInclusive ? " (included)" : "")}</dt><dd>${ssrInterpolate(fmt(unref(cart).totals.taxTotal))}</dd><dt class="dl-total">Total</dt><dd class="dl-total">${ssrInterpolate(fmt(unref(cart).totals.total))}</dd></dl>`);
			} else _push(`<!---->`);
		};
	}
});
// app/components/store/CartTotals.vue
var _sfc_setup = CartTotals_vue_vue_type_script_setup_true_lang_default.setup;
CartTotals_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/CartTotals.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var CartTotals_default = Object.assign(CartTotals_vue_vue_type_script_setup_true_lang_default, { __name: "StoreCartTotals" });
export { CartLines_default as n, CartTotals_default as t };

//# sourceMappingURL=CartTotals-D-_LAx8R.js.map