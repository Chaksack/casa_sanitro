import { _ as _plugin_vue_export_helper_default, a as useRoute, N as NuxtLink, s as ssrRenderList$2 } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, withCtx, openBlock, createBlock, createVNode, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrInterpolate } from 'vue/server-renderer';
import 'node:module';
import 'node:buffer';
import 'node:http';
import 'node:https';
import 'node:zlib';
import 'node:stream';
import 'node:util';
import 'node:url';
import 'node:net';
import 'node:fs';
import 'node:path';
import '../nitro/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:events';
import 'node:crypto';
import 'nostics';
import 'uint8array-extras';
import '@neondatabase/serverless';
import 'drizzle-orm/neon-http';
import 'drizzle-orm/neon-serverless';
import 'drizzle-orm/node-postgres';
import 'pg';
import 'ws';
import 'drizzle-orm/pg-core';
import 'ulid';
import 'drizzle-orm';
import 'resend';
import 'ipx';
import 'vue-router';
import 'pinia';

var settings_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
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
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-6b74bcff${_scopeId}><path d="m15 18-6-6 6-6" data-v-6b74bcff${_scopeId}></path></svg> Back to store `);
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
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`${ssrInterpolate(i.label)}`);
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
var _sfc_setup = settings_vue_vue_type_script_setup_true_lang_default.setup;
settings_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/settings.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var settings_default = /* @__PURE__ */ _plugin_vue_export_helper_default(settings_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-6b74bcff"]]);

export { settings_default as default };
//# sourceMappingURL=settings-BV1a-YF6.mjs.map
