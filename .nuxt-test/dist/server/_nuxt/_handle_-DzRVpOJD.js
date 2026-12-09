import { t as Listing_default } from "./Listing-DQubnlRq.js";
import { l as useRoute, v as createError } from "./error-DLiBjqnw.js";
import { n as useSeoMeta, t as useHead } from "./head-CbMC8159.js";
import { r as useStoreFetch } from "./Image-BhDJ_NnQ.js";
import { computed, defineComponent, mergeProps, unref, useSSRContext, withAsyncContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
// app/pages/collections/[handle].vue?vue&type=script&setup=true&lang.ts
var _handle__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[handle]",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const handle = computed(() => String(route.params.handle));
		const { data, error } = ([__temp, __restore] = withAsyncContext(() => useStoreFetch(() => `/api/store/collections/${handle.value}`, { key: `collection-${handle.value}` }, "$aqcAndip_D")), __temp = await __temp, __restore(), __temp);
		if (error.value) throw createError({
			statusCode: 404,
			statusMessage: "Collection not found",
			fatal: true
		});
		useSeoMeta({
			title: () => `${data.value?.collection.title ?? "Collection"} · Parwani`,
			description: () => data.value?.collection.description ?? void 0
		});
		useHead({ script: [{
			type: "application/ld+json",
			innerHTML: () => JSON.stringify({
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement: [{
					"@type": "ListItem",
					position: 1,
					name: "Collections",
					item: "/collections"
				}, {
					"@type": "ListItem",
					position: 2,
					name: data.value?.collection.title
				}]
			})
		}] });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreListing = Listing_default;
			if (unref(data)) _push(ssrRenderComponent(_component_StoreListing, mergeProps({
				collection: unref(handle),
				title: unref(data).collection.title,
				description: unref(data).collection.description,
				crumbs: [{
					label: "Collections",
					to: "/collections"
				}, { label: unref(data).collection.title }]
			}, _attrs), null, _parent));
			else _push(`<!---->`);
		};
	}
});
// app/pages/collections/[handle].vue
var _sfc_setup = _handle__vue_vue_type_script_setup_true_lang_default.setup;
_handle__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/collections/[handle].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _handle__default = _handle__vue_vue_type_script_setup_true_lang_default;
export { _handle__default as default };

//# sourceMappingURL=_handle_-DzRVpOJD.js.map