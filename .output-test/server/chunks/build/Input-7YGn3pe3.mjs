import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { defineComponent, useModel, useId, computed, mergeProps, unref, mergeModels, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderClass, ssrInterpolate, ssrRenderSlot, ssrRenderDynamicModel, ssrIncludeBooleanAttr } from 'vue/server-renderer';

var Input_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Input",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({
    label: {},
    hint: {},
    error: {},
    type: { default: "text" },
    id: {},
    placeholder: {},
    required: { type: Boolean },
    disabled: { type: Boolean },
    readonly: { type: Boolean },
    name: {},
    mono: { type: Boolean },
    autocomplete: {},
    min: {},
    max: {},
    step: {},
    hideLabel: { type: Boolean },
    inputmode: {}
  }, {
    "modelValue": {},
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props) {
    const props = __props;
    const model = useModel(__props, "modelValue");
    const autoId = useId();
    const inputId = computed(() => {
      var _a;
      return (_a = props.id) != null ? _a : autoId;
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: ["ui-field", { "has-error": __props.error }] }, _attrs))} data-v-3083023f>`);
      if (__props.label) {
        _push(`<label${ssrRenderAttr("for", unref(inputId))} class="${ssrRenderClass([{ "sr-only": __props.hideLabel }, "ui-field__label"])}" data-v-3083023f>${ssrInterpolate(__props.label)}`);
        if (__props.required) _push(`<span aria-hidden="true" data-v-3083023f> *</span>`);
        else _push(`<!---->`);
        _push(`</label>`);
      } else _push(`<!---->`);
      _push(`<div class="ui-input-wrap" data-v-3083023f>`);
      if (_ctx.$slots.prefix) {
        _push(`<span class="ui-input__affix" data-v-3083023f>`);
        ssrRenderSlot(_ctx.$slots, "prefix", {}, null, _push, _parent);
        _push(`</span>`);
      } else _push(`<!---->`);
      _push(`<input${ssrRenderAttr("id", unref(inputId))}${ssrRenderDynamicModel(__props.type, model.value, null)} class="${ssrRenderClass([{ mono: __props.mono }, "ui-input"])}"${ssrRenderAttr("type", __props.type)}${ssrRenderAttr("placeholder", __props.placeholder)}${ssrIncludeBooleanAttr(__props.required) ? " required" : ""}${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""}${ssrIncludeBooleanAttr(__props.readonly) ? " readonly" : ""}${ssrRenderAttr("name", __props.name)}${ssrRenderAttr("autocomplete", __props.autocomplete)}${ssrRenderAttr("min", __props.min)}${ssrRenderAttr("max", __props.max)}${ssrRenderAttr("step", __props.step)}${ssrRenderAttr("inputmode", __props.inputmode)}${ssrRenderAttr("aria-invalid", __props.error ? true : void 0)}${ssrRenderAttr("aria-describedby", __props.error || __props.hint ? `${unref(inputId)}-desc` : void 0)} data-v-3083023f>`);
      if (_ctx.$slots.suffix) {
        _push(`<span class="ui-input__affix" data-v-3083023f>`);
        ssrRenderSlot(_ctx.$slots, "suffix", {}, null, _push, _parent);
        _push(`</span>`);
      } else _push(`<!---->`);
      _push(`</div>`);
      if (__props.error || __props.hint) _push(`<p${ssrRenderAttr("id", `${unref(inputId)}-desc`)} class="${ssrRenderClass([{ "text-danger": __props.error }, "ui-field__hint"])}" data-v-3083023f>${ssrInterpolate((_a = __props.error) != null ? _a : __props.hint)}</p>`);
      else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup = Input_vue_vue_type_script_setup_true_lang_default.setup;
Input_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/Input.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Input_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Input_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-3083023f"]]), { __name: "UiInput" });

export { Input_default as I };
//# sourceMappingURL=Input-7YGn3pe3.mjs.map
