import { t as Listing_default } from "./Listing-DQubnlRq.js";
import { n as ssrRenderList$2, r as NuxtLink, t as renderList$2 } from "./render-list-DjFtv9NZ.js";
import { l as useRoute, v as createError } from "./error-DLiBjqnw.js";
import { n as useSeoMeta, t as useHead } from "./head-CbMC8159.js";
import { r as useStoreFetch } from "./Image-BhDJ_NnQ.js";
import { n as departmentForCategory } from "./departments-BEyD_dU0.js";
import { n as _plugin_vue_export_helper_default } from "../server.mjs";
import { Fragment, computed, createBlock, createCommentVNode, createTextVNode, createVNode, defineComponent, openBlock, toDisplayString, unref, useSSRContext, withAsyncContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
// app/pages/categories/[...handle].vue?vue&type=script&setup=true&lang.ts
var ____handle__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[...handle]",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const path = computed(() => (Array.isArray(route.params.handle) ? route.params.handle : [route.params.handle]).filter(Boolean));
		const leaf = computed(() => path.value[path.value.length - 1] ?? "");
		const { data } = ([__temp, __restore] = withAsyncContext(() => useStoreFetch("/api/store/categories", {
			key: "store-categories",
			default: () => ({ data: [] })
		}, "$r8P7fEV_wX")), __temp = await __temp, __restore(), __temp);
		const category = computed(() => data.value.data.find((c) => c.handle === leaf.value));
		if (!category.value) throw createError({
			statusCode: 404,
			statusMessage: "Category not found",
			fatal: true
		});
		const trail = computed(() => {
			const out = [];
			for (let c = category.value; c; c = data.value.data.find((x) => x.id === c.parentId)) out.unshift(c);
			return out;
		});
		const children = computed(() => data.value.data.filter((c) => c.parentId === category.value?.id));
		const crumbs = computed(() => trail.value.map((c, i) => ({
			label: c.name,
			to: i < trail.value.length - 1 ? `/categories/${trail.value.slice(0, i + 1).map((x) => x.handle).join("/")}` : void 0
		})));
		const department = computed(() => category.value ? departmentForCategory(category.value.handle) : void 0);
		const isDepartment = computed(() => department.value?.handle === category.value?.handle);
		useSeoMeta({
			title: () => `${category.value?.name ?? "Category"} · Parwani`,
			description: () => category.value?.description ?? void 0
		});
		useHead({ script: [{
			type: "application/ld+json",
			innerHTML: () => JSON.stringify({
				"@context": "https://schema.org",
				"@type": "BreadcrumbList",
				itemListElement: trail.value.map((c, i) => ({
					"@type": "ListItem",
					position: i + 1,
					name: c.name,
					item: `/categories/${trail.value.slice(0, i + 1).map((x) => x.handle).join("/")}`
				}))
			})
		}] });
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreListing = Listing_default;
			const _component_NuxtLink = NuxtLink;
			if (unref(category)) {
				_push(`<div${ssrRenderAttrs(_attrs)} data-v-ba4239ef>`);
				_push(ssrRenderComponent(_component_StoreListing, {
					category: unref(category).handle,
					title: unref(category).name,
					description: unref(category).description,
					crumbs: unref(crumbs),
					logo: unref(isDepartment) ? unref(department)?.logo : void 0
				}, {
					intro: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							if (unref(department) && unref(isDepartment)) _push(`<p class="dept-note" data-v-ba4239ef${_scopeId}>A Parwani department for ${ssrInterpolate(unref(department).short.toLowerCase())}</p>`);
							else if (unref(department)) _push(ssrRenderComponent(_component_NuxtLink, {
								to: unref(department).to,
								class: "dept-part"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`<span data-v-ba4239ef${_scopeId}>Part of</span><img${ssrRenderAttr("src", unref(department).logo.src)}${ssrRenderAttr("alt", unref(department).name)}${ssrRenderAttr("width", unref(department).logo.width)}${ssrRenderAttr("height", unref(department).logo.height)} class="dept-part__logo" data-v-ba4239ef${_scopeId}>`);
									else return [createVNode("span", null, "Part of"), createVNode("img", {
										src: unref(department).logo.src,
										alt: unref(department).name,
										width: unref(department).logo.width,
										height: unref(department).logo.height,
										class: "dept-part__logo"
									}, null, 8, [
										"src",
										"alt",
										"width",
										"height"
									])];
								}),
								_: 1
							}, _parent, _scopeId));
							else _push(`<!---->`);
							if (unref(children).length) {
								_push(`<nav class="subcats" aria-label="Subcategories" data-v-ba4239ef${_scopeId}><!--[-->`);
								ssrRenderList$2(unref(children), (c) => {
									_push(ssrRenderComponent(_component_NuxtLink, {
										key: c.id,
										to: `${unref(route).path.replace(/\/$/, "")}/${c.handle}`,
										class: "subcat"
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`${ssrInterpolate(c.name)}`);
											else return [createTextVNode(toDisplayString(c.name), 1)];
										}),
										_: 2
									}, _parent, _scopeId));
								});
								_push(`<!--]--></nav>`);
							} else _push(`<!---->`);
						} else return [unref(department) && unref(isDepartment) ? (openBlock(), createBlock("p", {
							key: 0,
							class: "dept-note"
						}, "A Parwani department for " + toDisplayString(unref(department).short.toLowerCase()), 1)) : unref(department) ? (openBlock(), createBlock(_component_NuxtLink, {
							key: 1,
							to: unref(department).to,
							class: "dept-part"
						}, {
							default: withCtx(() => [createVNode("span", null, "Part of"), createVNode("img", {
								src: unref(department).logo.src,
								alt: unref(department).name,
								width: unref(department).logo.width,
								height: unref(department).logo.height,
								class: "dept-part__logo"
							}, null, 8, [
								"src",
								"alt",
								"width",
								"height"
							])]),
							_: 1
						}, 8, ["to"])) : createCommentVNode("", true), unref(children).length ? (openBlock(), createBlock("nav", {
							key: 2,
							class: "subcats",
							"aria-label": "Subcategories"
						}, [(openBlock(true), createBlock(Fragment, null, renderList$2(unref(children), (c) => {
							return openBlock(), createBlock(_component_NuxtLink, {
								key: c.id,
								to: `${unref(route).path.replace(/\/$/, "")}/${c.handle}`,
								class: "subcat"
							}, {
								default: withCtx(() => [createTextVNode(toDisplayString(c.name), 1)]),
								_: 2
							}, 1032, ["to"]);
						}), 128))])) : createCommentVNode("", true)];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else _push(`<!---->`);
		};
	}
});
// app/pages/categories/[...handle].vue
var _sfc_setup = ____handle__vue_vue_type_script_setup_true_lang_default.setup;
____handle__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/categories/[...handle].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ____handle__default = /*#__PURE__*/ _plugin_vue_export_helper_default(____handle__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ba4239ef"]]);
export { ____handle__default as default };

//# sourceMappingURL=_...handle_-EqgvLXHh.js.map