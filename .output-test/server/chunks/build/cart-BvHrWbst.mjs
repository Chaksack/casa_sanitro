import { _ as _plugin_vue_export_helper_default, b as useSeoMeta, B as Button_default, s as ssrRenderList$2 } from '../virtual/entry.mjs';
import { C as CartLines_default, a as CartTotals_default } from './CartTotals-D-_LAx8R.mjs';
import { I as Input_default } from './Input-7YGn3pe3.mjs';
import { u as useCartStore } from './cart-6j_NexQh.mjs';
import { defineComponent, ref, mergeProps, unref, withCtx, createTextVNode, isRef, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent, ssrRenderAttr } from 'vue/server-renderer';
import 'node:module';
import 'node:buffer';
import 'node:http';
import 'node:https';
import 'node:zlib';
import 'node:stream';
import 'node:util';
import 'node:url';
import 'node:net';
import 'node:fs';
import 'node:path';
import '../nitro/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:events';
import 'node:crypto';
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
import 'drizzle-orm';
import 'resend';
import 'ipx';
import 'vue-router';
import 'pinia';
import './Image-BhDJ_NnQ.mjs';
import './QuantityStepper-CkEJdxN2.mjs';

var cart_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "cart",
  __ssrInlineRender: true,
  setup(__props) {
    useSeoMeta({
      title: "Cart \xB7 Parwani",
      robots: "noindex"
    });
    const cartStore = useCartStore();
    const code = ref("");
    const codeError = ref("");
    const loaded = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_UiButton = Button_default;
      const _component_StoreCartLines = CartLines_default;
      const _component_UiInput = Input_default;
      const _component_StoreCartTotals = CartTotals_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "cart-page" }, _attrs))} data-v-ed8c983c><h1 class="section-heading" data-v-ed8c983c>Cart</h1>`);
      if (unref(cartStore).notice) _push(`<p class="notice" role="status" data-v-ed8c983c>${ssrInterpolate(unref(cartStore).notice)}</p>`);
      else _push(`<!---->`);
      if (!unref(loaded)) _push(`<div class="meta" data-v-ed8c983c>Loading your cart\u2026</div>`);
      else if (!unref(cartStore).count) {
        _push(`<div class="empty" data-v-ed8c983c><p class="lead heading-second" data-v-ed8c983c>Your cart is empty.</p>`);
        _push(ssrRenderComponent(_component_UiButton, {
          variant: "primary",
          to: "/shop"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Shop now`);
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
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Apply`);
            else return [createTextVNode("Apply")];
          }),
          _: 1
        }, _parent));
        _push(`</form>`);
        if ((_a = unref(cartStore).cart) == null ? void 0 : _a.promotions.length) {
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
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Checkout`);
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
var _sfc_setup = cart_vue_vue_type_script_setup_true_lang_default.setup;
cart_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/cart.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var cart_default = /* @__PURE__ */ _plugin_vue_export_helper_default(cart_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ed8c983c"]]);

export { cart_default as default };
//# sourceMappingURL=cart-BvHrWbst.mjs.map
