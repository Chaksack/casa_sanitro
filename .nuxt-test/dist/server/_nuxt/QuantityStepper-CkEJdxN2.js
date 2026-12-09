import { n as _plugin_vue_export_helper_default } from "../server.mjs";
import { defineComponent, mergeModels, mergeProps, useModel, useSSRContext } from "vue";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderAttr, ssrRenderAttrs } from "vue/server-renderer";
// app/components/store/QuantityStepper.vue?vue&type=script&setup=true&lang.ts
var QuantityStepper_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "QuantityStepper",
	__ssrInlineRender: true,
	props: /*@__PURE__*/ mergeModels({
		label: {},
		min: { default: 1 },
		max: { default: 99 },
		disabled: { type: Boolean },
		size: { default: "md" }
	}, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const model = useModel(__props, "modelValue");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				class: ["stepper", `stepper--${__props.size}`],
				role: "group",
				"aria-label": __props.label
			}, _attrs))} data-v-41be10e1><button type="button"${ssrIncludeBooleanAttr(__props.disabled || model.value <= __props.min) ? " disabled" : ""}${ssrRenderAttr("aria-label", `Decrease ${__props.label}`)} data-v-41be10e1><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-41be10e1><path d="M5 12h14" data-v-41be10e1></path></svg></button><output class="num" aria-live="polite" data-v-41be10e1>${ssrInterpolate(model.value)}</output><button type="button"${ssrIncludeBooleanAttr(__props.disabled || model.value >= __props.max) ? " disabled" : ""}${ssrRenderAttr("aria-label", `Increase ${__props.label}`)} data-v-41be10e1><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-41be10e1><path d="M12 5v14M5 12h14" data-v-41be10e1></path></svg></button></div>`);
		};
	}
});
// app/components/store/QuantityStepper.vue
var _sfc_setup = QuantityStepper_vue_vue_type_script_setup_true_lang_default.setup;
QuantityStepper_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/QuantityStepper.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var QuantityStepper_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(QuantityStepper_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-41be10e1"]]), { __name: "StoreQuantityStepper" });
export { QuantityStepper_default as t };

//# sourceMappingURL=QuantityStepper-CkEJdxN2.js.map