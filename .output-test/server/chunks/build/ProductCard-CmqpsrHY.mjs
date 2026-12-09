import { I as Image_default } from './Image-BhDJ_NnQ.mjs';
import { _ as _plugin_vue_export_helper_default, N as NuxtLink } from '../virtual/entry.mjs';
import { a as useWishlistStore, b as useQuickAddStore, u as useRegion, P as Price_default } from './quick-add-EAizOBhm.mjs';
import { defineComponent, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { Heart, ShoppingCart } from '@lucide/vue';

var ProductCard_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ProductCard",
  __ssrInlineRender: true,
  props: {
    product: {},
    eager: { type: Boolean }
  },
  setup(__props) {
    const props = __props;
    const wishlist = useWishlistStore();
    const quick = useQuickAddStore();
    useRegion();
    const savePercent = computed(() => {
      const p = props.product.price;
      if (!p || !p.originalAmount || p.originalAmount <= p.amount) return 0;
      return Math.round((p.originalAmount - p.amount) / p.originalAmount * 100);
    });
    const saved = computed(() => wishlist.ready && wishlist.has(props.product.handle));
    const adding = computed(() => quick.loadingHandle === props.product.handle);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_StoreImage = Image_default;
      const _component_NuxtLink = NuxtLink;
      const _component_StorePrice = Price_default;
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "card" }, _attrs))} data-v-d3a25e45><div class="card__media" data-v-d3a25e45>`);
      _push(ssrRenderComponent(_component_StoreImage, {
        src: __props.product.thumbnail,
        alt: __props.product.title,
        seed: __props.product.handle,
        eager: __props.eager,
        ratio: "1"
      }, null, _parent));
      if (unref(savePercent)) _push(`<span class="card__badge card__badge--deal" data-v-d3a25e45>Save ${ssrInterpolate(unref(savePercent))}%</span>`);
      else if (!__props.product.inStock) _push(`<span class="card__badge card__badge--out" data-v-d3a25e45>Sold out</span>`);
      else _push(`<!---->`);
      _push(`<button type="button" class="${ssrRenderClass([{ "is-saved": unref(saved) }, "card__wish"])}"${ssrRenderAttr("aria-pressed", unref(saved))}${ssrRenderAttr("aria-label", unref(saved) ? `Remove ${__props.product.title} from wishlist` : `Save ${__props.product.title} to wishlist`)} data-v-d3a25e45>`);
      _push(ssrRenderComponent(unref(Heart), {
        size: 18,
        "stroke-width": 1.8,
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</button></div><div class="card__body" data-v-d3a25e45><h3 class="card__title" data-v-d3a25e45>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: `/products/${__props.product.handle}`,
        class: "card__link"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(__props.product.title)}`);
          else return [createTextVNode(toDisplayString(__props.product.title), 1)];
        }),
        _: 1
      }, _parent));
      _push(`</h3>`);
      if (__props.product.subtitle) _push(`<p class="card__sub" data-v-d3a25e45>${ssrInterpolate(__props.product.subtitle)}</p>`);
      else _push(`<!---->`);
      _push(`<p class="${ssrRenderClass([{ "card__price--deal": unref(savePercent) }, "card__price"])}" data-v-d3a25e45>`);
      _push(ssrRenderComponent(_component_StorePrice, {
        price: __props.product.price,
        from: __props.product.priceVaries
      }, null, _parent));
      _push(`</p><button type="button" class="card__add"${ssrIncludeBooleanAttr(!__props.product.inStock || !__props.product.price || unref(adding)) ? " disabled" : ""}${ssrRenderAttr("aria-busy", unref(adding) || void 0)} data-v-d3a25e45>`);
      _push(ssrRenderComponent(unref(ShoppingCart), {
        size: 15,
        "stroke-width": 2,
        "aria-hidden": "true"
      }, null, _parent));
      _push(` ${ssrInterpolate(!__props.product.inStock ? "Sold out" : unref(adding) ? "Adding\u2026" : "Add to cart")}<span class="sr-only" data-v-d3a25e45>${ssrInterpolate(__props.product.title)}</span></button></div></article>`);
    };
  }
});
var _sfc_setup = ProductCard_vue_vue_type_script_setup_true_lang_default.setup;
ProductCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/ProductCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ProductCard_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ProductCard_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d3a25e45"]]), { __name: "StoreProductCard" });

export { ProductCard_default as P };
//# sourceMappingURL=ProductCard-CmqpsrHY.mjs.map
