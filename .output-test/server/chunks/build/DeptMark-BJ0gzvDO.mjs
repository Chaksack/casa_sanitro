import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { defineComponent, computed, mergeProps, createVNode, resolveDynamicComponent, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderVNode } from 'vue/server-renderer';

var DeptMark_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "DeptMark",
  __ssrInlineRender: true,
  props: {
    department: {},
    size: { default: 28 }
  },
  setup(__props) {
    const props = __props;
    const iconSize = computed(() => Math.round(props.size * 0.55));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<span${ssrRenderAttrs(mergeProps({
        class: ["dept-mark", `dept-mark--${__props.department.handle}`],
        style: {
          width: `${__props.size}px`,
          height: `${__props.size}px`,
          borderRadius: `${Math.round(__props.size / 4)}px`
        },
        "aria-hidden": "true"
      }, _attrs))} data-v-6815f6ae>`);
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(__props.department.icon), {
        size: unref(iconSize),
        "stroke-width": 2
      }, null), _parent);
      _push(`</span>`);
    };
  }
});
var _sfc_setup = DeptMark_vue_vue_type_script_setup_true_lang_default.setup;
DeptMark_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/DeptMark.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var DeptMark_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(DeptMark_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-6815f6ae"]]), { __name: "StoreDeptMark" });

export { DeptMark_default as D };
//# sourceMappingURL=DeptMark-BJ0gzvDO.mjs.map
