import { n as ssrRenderList$2, r as NuxtLink } from "./render-list-DjFtv9NZ.js";
import { r as useStoreFetch, t as Image_default } from "./Image-BhDJ_NnQ.js";
import { n as useSeoMeta } from "./head-CbMC8159.js";
import { n as _plugin_vue_export_helper_default } from "../server.mjs";
import { createVNode, defineComponent, mergeProps, toDisplayString, unref, useSSRContext, withAsyncContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
// app/pages/collections/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		useSeoMeta({ title: "Collections · Parwani" });
		const { data } = ([__temp, __restore] = withAsyncContext(() => useStoreFetch("/api/store/collections", {
			key: "store-collections",
			default: () => ({ data: [] })
		}, "$fkpxLeSi1G")), __temp = await __temp, __restore(), __temp);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			const _component_StoreImage = Image_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "collections" }, _attrs))} data-v-379ab1c9><header class="head" data-v-379ab1c9><h1 class="section-heading" data-v-379ab1c9>Collections</h1><p class="lead heading-second" data-v-379ab1c9>Edits for the season, the table and the pantry.</p></header><ul class="grid" data-v-379ab1c9><!--[-->`);
			ssrRenderList$2(unref(data).data, (c) => {
				_push(`<li data-v-379ab1c9>`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: `/collections/${c.handle}`,
					class: "tile"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(_component_StoreImage, {
								src: c.thumbnail,
								alt: c.title,
								seed: c.handle,
								ratio: "3 / 2"
							}, null, _parent, _scopeId));
							_push(`<div class="tile__text" data-v-379ab1c9${_scopeId}><h2 class="lead" data-v-379ab1c9${_scopeId}>${ssrInterpolate(c.title)}</h2><p class="muted" data-v-379ab1c9${_scopeId}>${ssrInterpolate(c.description)}</p><p class="meta num" data-v-379ab1c9${_scopeId}>${ssrInterpolate(c.productCount)} products</p></div>`);
						} else return [createVNode(_component_StoreImage, {
							src: c.thumbnail,
							alt: c.title,
							seed: c.handle,
							ratio: "3 / 2"
						}, null, 8, [
							"src",
							"alt",
							"seed"
						]), createVNode("div", { class: "tile__text" }, [
							createVNode("h2", { class: "lead" }, toDisplayString(c.title), 1),
							createVNode("p", { class: "muted" }, toDisplayString(c.description), 1),
							createVNode("p", { class: "meta num" }, toDisplayString(c.productCount) + " products", 1)
						])];
					}),
					_: 2
				}, _parent));
				_push(`</li>`);
			});
			_push(`<!--]--></ul></div>`);
		};
	}
});
// app/pages/collections/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/collections/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var collections_default = /*#__PURE__*/ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-379ab1c9"]]);
export { collections_default as default };

//# sourceMappingURL=collections-CBmOOqWq.js.map