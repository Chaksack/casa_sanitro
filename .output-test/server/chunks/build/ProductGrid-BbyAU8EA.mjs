import { P as ProductCard_default } from './ProductCard-CmqpsrHY.mjs';
import { _ as _plugin_vue_export_helper_default, s as ssrRenderList$2 } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent } from 'vue/server-renderer';

var ProductGrid_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "ProductGrid",
  __ssrInlineRender: true,
  props: {
    products: {},
    columns: { default: 4 },
    eagerCount: { default: 0 }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_StoreProductCard = ProductCard_default;
      _push(`<ul${ssrRenderAttrs(mergeProps({
        class: "grid",
        style: { "--cols": __props.columns }
      }, _attrs))} data-v-4e7f5976><!--[-->`);
      ssrRenderList$2(__props.products, (p, i) => {
        _push(`<li data-v-4e7f5976>`);
        _push(ssrRenderComponent(_component_StoreProductCard, {
          product: p,
          eager: i < __props.eagerCount
        }, null, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul>`);
    };
  }
});
var _sfc_setup = ProductGrid_vue_vue_type_script_setup_true_lang_default.setup;
ProductGrid_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/ProductGrid.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ProductGrid_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(ProductGrid_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4e7f5976"]]), { __name: "StoreProductGrid" });

export { ProductGrid_default as P };
//# sourceMappingURL=ProductGrid-BbyAU8EA.mjs.map
