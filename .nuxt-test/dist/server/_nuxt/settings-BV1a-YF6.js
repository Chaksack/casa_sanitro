import { n as ssrRenderList$2, r as NuxtLink } from "./render-list-DjFtv9NZ.js";
import { l as useRoute } from "./error-DLiBjqnw.js";
import { n as _plugin_vue_export_helper_default } from "../server.mjs";
import { createBlock, createTextVNode, createVNode, defineComponent, mergeProps, openBlock, toDisplayString, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
// app/layouts/settings.vue?vue&type=script&setup=true&lang.ts
var settings_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "settings",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const groups = [
			{
				label: "General",
				items: [
					{
						to: "/admin/settings/store",
						label: "Store"
					},
					{
						to: "/admin/settings/regions",
						label: "Regions"
					},
					{
						to: "/admin/settings/payments",
						label: "Payments"
					},
					{
						to: "/admin/settings/sales-channels",
						label: "Sales channels"
					},
					{
						to: "/admin/settings/locations",
						label: "Locations & shipping"
					},
					{
						to: "/admin/settings/tax-regions",
						label: "Tax regions"
					},
					{
						to: "/admin/settings/return-reasons",
						label: "Return reasons"
					},
					{
						to: "/admin/settings/product-types",
						label: "Product types & tags"
					}
				]
			},
			{
				label: "Developer",
				items: [
					{
						to: "/admin/settings/publishable-keys",
						label: "Publishable API keys"
					},
					{
						to: "/admin/settings/secret-keys",
						label: "Secret API keys"
					},
					{
						to: "/admin/settings/webhooks",
						label: "Webhooks"
					},
					{
						to: "/admin/settings/workflows",
						label: "Workflows"
					}
				]
			},
			{
				label: "Team",
				items: [{
					to: "/admin/settings/users",
					label: "Users & roles"
				}, {
					to: "/admin/settings/profile",
					label: "Profile"
				}]
			}
		];
		const isActive = (to) => route.path === to || route.path.startsWith(`${to}/`);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "admin-shell" }, _attrs))} data-v-6b74bcff><aside class="settings-side" data-v-6b74bcff>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/orders",
				class: "back"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-6b74bcff${_scopeId}><path d="m15 18-6-6 6-6" data-v-6b74bcff${_scopeId}></path></svg> Back to store `);
					else return [(openBlock(), createBlock("svg", {
						width: "14",
						height: "14",
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						"stroke-width": "1.8",
						"aria-hidden": "true"
					}, [createVNode("path", { d: "m15 18-6-6 6-6" })])), createTextVNode(" Back to store ")];
				}),
				_: 1
			}, _parent));
			_push(`<nav aria-label="Settings" data-v-6b74bcff><!--[-->`);
			ssrRenderList$2(groups, (g) => {
				_push(`<div class="group" data-v-6b74bcff><p class="eyebrow group__label" data-v-6b74bcff>${ssrInterpolate(g.label)}</p><ul data-v-6b74bcff><!--[-->`);
				ssrRenderList$2(g.items, (i) => {
					_push(`<li data-v-6b74bcff>`);
					_push(ssrRenderComponent(_component_NuxtLink, {
						to: i.to,
						class: ["nav-item", { "is-active": isActive(i.to) }]
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(i.label)}`);
							else return [createTextVNode(toDisplayString(i.label), 1)];
						}),
						_: 2
					}, _parent));
					_push(`</li>`);
				});
				_push(`<!--]--></ul></div>`);
			});
			_push(`<!--]--></nav></aside><main id="admin-main" class="admin-content" data-v-6b74bcff>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</main></div>`);
		};
	}
});
// app/layouts/settings.vue
var _sfc_setup = settings_vue_vue_type_script_setup_true_lang_default.setup;
settings_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/settings.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var settings_default = /*#__PURE__*/ _plugin_vue_export_helper_default(settings_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-6b74bcff"]]);
export { settings_default as default };

//# sourceMappingURL=settings-BV1a-YF6.js.map