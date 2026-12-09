import { t as DeptMark_default } from "./DeptMark-BJ0gzvDO.js";
import { n as ssrRenderList$2, r as NuxtLink } from "./render-list-DjFtv9NZ.js";
import { n as useSeoMeta } from "./head-CbMC8159.js";
import { t as DEPARTMENTS } from "./departments-BEyD_dU0.js";
import { n as _plugin_vue_export_helper_default } from "../server.mjs";
import { createTextVNode, defineComponent, mergeProps, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderClass, ssrRenderComponent } from "vue/server-renderer";
// app/pages/about.vue?vue&type=script&setup=true&lang.ts
var about_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "about",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta({
			title: "About · Parwani",
			description: "Parwani is one store with two departments: Casa Sanitro for plumbing and electrical supplies, and Electrowe for electronics and appliances."
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_StoreDeptMark = DeptMark_default;
			const _component_NuxtLink = NuxtLink;
			_push(`<article${ssrRenderAttrs(mergeProps({ class: "about" }, _attrs))} data-v-c14a865d><header class="about__head" data-v-c14a865d><p class="eyebrow" data-v-c14a865d>About</p><h1 class="display" data-v-c14a865d> Parwani <span class="heading-second" data-v-c14a865d>one store, two departments.</span></h1></header><!--[-->`);
			ssrRenderList$2("DEPARTMENTS" in _ctx ? _ctx.DEPARTMENTS : unref(DEPARTMENTS), (d) => {
				_push(`<section${ssrRenderAttr("id", d.handle)} class="${ssrRenderClass([`about__dept--${d.handle}`, "about__section about__dept"])}" data-v-c14a865d><h2 class="lead about__dept-title" data-v-c14a865d>`);
				_push(ssrRenderComponent(_component_StoreDeptMark, {
					department: d,
					size: 28
				}, null, _parent));
				_push(` ${ssrInterpolate(d.name)} <span class="muted" data-v-c14a865d>· ${ssrInterpolate(d.short)}</span></h2><p data-v-c14a865d>${ssrInterpolate(d.description)} `);
				_push(ssrRenderComponent(_component_NuxtLink, { to: d.to }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Shop ${ssrInterpolate(d.name)}`);
						else return [createTextVNode("Shop " + toDisplayString(d.name), 1)];
					}),
					_: 2
				}, _parent));
				_push(`.</p></section>`);
			});
			_push(`<!--]--><section id="trade" class="about__section" data-v-c14a865d><h2 class="lead" data-v-c14a865d>Trade accounts</h2><p data-v-c14a865d>Plumbers, electricians, contractors and facilities teams can open a trade account for volume pricing across both departments, materials held for collection at the Casa Sanitro trade counter in Tema, delivery to site and monthly credit terms once approved. Send us a materials list and we will quote it the same working day.</p></section><section id="installation" class="about__section" data-v-c14a865d><h2 class="lead" data-v-c14a865d>Installation</h2><p data-v-c14a865d>We can arrange a vetted plumber, electrician or appliance technician to install what you buy, from a basin mixer or a new consumer unit to a split air conditioner. Call us after you order and we will book a visit.</p></section><section id="visit" class="about__section" data-v-c14a865d><h2 class="lead" data-v-c14a865d>Visit us</h2><p data-v-c14a865d>Casa Sanitro trade counter: Community 2, Harbour Road, Tema, Monday to Saturday 7:00–18:00. Electrowe showroom: 14 Oxford Street, Osu, Accra, Monday to Saturday 9:00–19:00. Orders from either department can be collected at either location.</p></section><section id="delivery" class="about__section" data-v-c14a865d><h2 class="lead" data-v-c14a865d>Delivery</h2><p data-v-c14a865d>Orders ship from our Tema warehouse, and one order can hold products from both departments. Standard delivery in Ghana takes 2–4 working days; express in Accra and Tema arrives same or next day; or pick up from the Osu showroom. Large appliances are delivered by our own van and carried to the room of your choice. International orders ship with DHL in 7–12 working days.</p></section><section id="returns" class="about__section" data-v-c14a865d><h2 class="lead" data-v-c14a865d>Returns and warranty</h2><p data-v-c14a865d>Return unused items in their original packaging within 14 days for a refund to your original payment method. Cut cable, cut pipe and gift cards can&#39;t be returned. Appliances and electronics carry the manufacturer&#39;s warranty, and we handle warranty claims for you.</p></section><section id="contact" class="about__section" data-v-c14a865d><h2 class="lead" data-v-c14a865d>Contact</h2><p data-v-c14a865d>+233 30 200 0222 · Tema trade counter and Osu showroom (see Visit us above)</p></section><section id="terms" class="about__section" data-v-c14a865d><h2 class="lead" data-v-c14a865d>Terms</h2><p data-v-c14a865d>Prices include VAT where shown. Orders are confirmed once payment is authorised or, for cash on delivery, once we&#39;ve called to confirm.</p></section><section id="privacy" class="about__section" data-v-c14a865d><h2 class="lead" data-v-c14a865d>Privacy</h2><p data-v-c14a865d>We store your name, contact details and order history to fulfil orders. Card details are handled by Paystack or Stripe and never reach our servers.</p></section></article>`);
		};
	}
});
// app/pages/about.vue
var _sfc_setup = about_vue_vue_type_script_setup_true_lang_default.setup;
about_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var about_default = /*#__PURE__*/ _plugin_vue_export_helper_default(about_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c14a865d"]]);
export { about_default as default };

//# sourceMappingURL=about-CDDRCt9K.js.map