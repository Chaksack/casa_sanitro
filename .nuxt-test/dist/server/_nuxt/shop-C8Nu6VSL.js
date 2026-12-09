import { t as Listing_default } from "./Listing-DQubnlRq.js";
import { l as useRoute } from "./error-DLiBjqnw.js";
import { n as useSeoMeta } from "./head-CbMC8159.js";
import { computed, defineComponent, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
// app/pages/shop.vue?vue&type=script&setup=true&lang.ts
var shop_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "shop",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const term = computed(() => typeof route.query.q === "string" ? route.query.q.trim() : "");
		useSeoMeta({
			title: () => term.value ? `“${term.value}” · Parwani` : "Shop · Parwani",
			description: "Everything at Parwani: plumbing and electrical from Casa Sanitro, electronics and appliances from Electrowe.",
			robots: () => term.value ? "noindex" : void 0
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Listing_default, mergeProps({
				title: unref(term) ? `Results for “${unref(term)}”` : "Shop",
				description: unref(term) ? "Products matching your search across Casa Sanitro and Electrowe." : "Both departments, Casa Sanitro and Electrowe, in stock and shipping from Tema.",
				crumbs: unref(term) ? [{
					label: "Shop",
					to: "/shop"
				}, { label: "Search" }] : [{ label: "Shop" }]
			}, _attrs), null, _parent));
		};
	}
});
// app/pages/shop.vue
var _sfc_setup = shop_vue_vue_type_script_setup_true_lang_default.setup;
shop_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/shop.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var shop_default = shop_vue_vue_type_script_setup_true_lang_default;
export { shop_default as default };

//# sourceMappingURL=shop-C8Nu6VSL.js.map