import { _ as _plugin_vue_export_helper_default, a as useRoute, u as useUserSession, h as useFetch, N as NuxtLink, s as ssrRenderList$2 } from '../virtual/entry.mjs';
import { mergeProps, defineComponent, withAsyncContext, ref, watch, computed, unref, withCtx, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderAttr, ssrInterpolate } from 'vue/server-renderer';
import { Inbox, Tag, Boxes, Users, BadgePercent, ReceiptText, ChartLine, MessageSquareText, Settings } from '@lucide/vue';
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

var Avatar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Avatar",
  __ssrInlineRender: true,
  props: {
    name: {},
    size: {}
  },
  setup(__props) {
    const props = __props;
    const initials = computed(() => {
      var _a;
      return ((_a = props.name) != null ? _a : "?").split(/\s+/).filter(Boolean).slice(0, 2).map((p) => {
        var _a2;
        return (_a2 = p[0]) == null ? void 0 : _a2.toUpperCase();
      }).join("");
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c;
      _push(`<span${ssrRenderAttrs(mergeProps({
        class: "ui-avatar",
        style: {
          width: `${(_a = __props.size) != null ? _a : 28}px`,
          height: `${(_b = __props.size) != null ? _b : 28}px`,
          fontSize: `${Math.round(((_c = __props.size) != null ? _c : 28) * 0.4)}px`
        },
        "aria-hidden": "true"
      }, _attrs))} data-v-059d994d>${ssrInterpolate(unref(initials))}</span>`);
    };
  }
});
var _sfc_setup$2 = Avatar_vue_vue_type_script_setup_true_lang_default.setup;
Avatar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/Avatar.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Avatar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Avatar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-059d994d"]]), { __name: "UiAvatar" });
var Sidebar_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Sidebar",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const { session } = useUserSession();
    const { data: counts } = ([__temp, __restore] = withAsyncContext(() => useFetch("/api/admin/stats/nav", {
      key: "admin-nav-counts",
      default: () => ({ unfulfilled: 0 }),
      server: false
    }, "$Z-aYI4N6T-")), __temp = await __temp, __restore(), __temp);
    const mobileOpen = ref(false);
    watch(() => route.fullPath, () => mobileOpen.value = false);
    function isActive(to, exact = false) {
      return exact ? route.path === to : route.path === to || route.path.startsWith(`${to}/`);
    }
    const productChildren = [
      {
        to: "/admin/collections",
        label: "Collections"
      },
      {
        to: "/admin/categories",
        label: "Categories"
      },
      {
        to: "/admin/gift-cards",
        label: "Gift cards"
      }
    ];
    const productsOpen = computed(() => isActive("/admin/products") || productChildren.some((c) => isActive(c.to)));
    const ordersOpen = computed(() => [
      "/admin/orders",
      "/admin/draft-orders",
      "/admin/returns",
      "/admin/exchanges"
    ].some((p) => isActive(p)));
    const displayName = computed(() => {
      var _a;
      const a = (_a = session.value) == null ? void 0 : _a.admin;
      return (a == null ? void 0 : a.name) || (a == null ? void 0 : a.email) || "Admin";
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = NuxtLink;
      const _component_UiAvatar = Avatar_default;
      _push(`<aside${ssrRenderAttrs(mergeProps({ class: ["sidebar", { "is-open": unref(mobileOpen) }] }, _attrs))} data-v-1efbf279><div class="sidebar__top" data-v-1efbf279>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/orders",
        class: "store-switcher"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`<span class="store-switcher__mark" aria-hidden="true" data-v-1efbf279${_scopeId}>K</span><span class="store-switcher__text" data-v-1efbf279${_scopeId}><span class="store-switcher__name" data-v-1efbf279${_scopeId}>Parwani</span><span class="meta" data-v-1efbf279${_scopeId}>Production store</span></span>`);
          else return [createVNode("span", {
            class: "store-switcher__mark",
            "aria-hidden": "true"
          }, "K"), createVNode("span", { class: "store-switcher__text" }, [createVNode("span", { class: "store-switcher__name" }, "Parwani"), createVNode("span", { class: "meta" }, "Production store")])];
        }),
        _: 1
      }, _parent));
      _push(`<button type="button" class="sidebar__toggle"${ssrRenderAttr("aria-expanded", unref(mobileOpen))} aria-controls="admin-nav" aria-label="Toggle navigation" data-v-1efbf279><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" data-v-1efbf279><path d="M4 6h16M4 12h16M4 18h16" data-v-1efbf279></path></svg></button></div><nav id="admin-nav" class="sidebar__nav" aria-label="Admin" data-v-1efbf279><ul class="nav-list" data-v-1efbf279><li data-v-1efbf279>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/orders",
        class: ["nav-item", { "is-active": isActive("/admin/orders") }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Inbox), {
              size: 16,
              "stroke-width": 1.8,
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span data-v-1efbf279${_scopeId}>Orders</span>`);
            if (unref(counts).unfulfilled) _push2(`<span class="nav-marker"${ssrRenderAttr("aria-label", `${unref(counts).unfulfilled} unfulfilled`)} data-v-1efbf279${_scopeId}>${ssrInterpolate(unref(counts).unfulfilled)}</span>`);
            else _push2(`<!---->`);
          } else return [
            createVNode(unref(Inbox), {
              size: 16,
              "stroke-width": 1.8,
              "aria-hidden": "true"
            }),
            createVNode("span", null, "Orders"),
            unref(counts).unfulfilled ? (openBlock(), createBlock("span", {
              key: 0,
              class: "nav-marker",
              "aria-label": `${unref(counts).unfulfilled} unfulfilled`
            }, toDisplayString(unref(counts).unfulfilled), 9, ["aria-label"])) : createCommentVNode("", true)
          ];
        }),
        _: 1
      }, _parent));
      if (unref(ordersOpen)) {
        _push(`<ul class="nav-sub" data-v-1efbf279><li data-v-1efbf279>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/admin/draft-orders",
          class: ["nav-item nav-item--sub", { "is-active": isActive("/admin/draft-orders") }]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Drafts`);
            else return [createTextVNode("Drafts")];
          }),
          _: 1
        }, _parent));
        _push(`</li><li data-v-1efbf279>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/admin/returns",
          class: ["nav-item nav-item--sub", { "is-active": isActive("/admin/returns") }]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Returns`);
            else return [createTextVNode("Returns")];
          }),
          _: 1
        }, _parent));
        _push(`</li><li data-v-1efbf279>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/admin/exchanges",
          class: ["nav-item nav-item--sub", { "is-active": isActive("/admin/exchanges") }]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Exchanges`);
            else return [createTextVNode("Exchanges")];
          }),
          _: 1
        }, _parent));
        _push(`</li></ul>`);
      } else _push(`<!---->`);
      _push(`</li><li data-v-1efbf279>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/products",
        class: ["nav-item", { "is-active": isActive("/admin/products") }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Tag), {
              size: 16,
              "stroke-width": 1.8,
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span data-v-1efbf279${_scopeId}>Products</span>`);
          } else return [createVNode(unref(Tag), {
            size: 16,
            "stroke-width": 1.8,
            "aria-hidden": "true"
          }), createVNode("span", null, "Products")];
        }),
        _: 1
      }, _parent));
      if (unref(productsOpen)) {
        _push(`<ul class="nav-sub" data-v-1efbf279><!--[-->`);
        ssrRenderList$2(productChildren, (c) => {
          _push(`<li data-v-1efbf279>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: c.to,
            class: ["nav-item nav-item--sub", { "is-active": isActive(c.to) }]
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`${ssrInterpolate(c.label)}`);
              else return [createTextVNode(toDisplayString(c.label), 1)];
            }),
            _: 2
          }, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--></ul>`);
      } else _push(`<!---->`);
      _push(`</li><li data-v-1efbf279>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/inventory",
        class: ["nav-item", { "is-active": isActive("/admin/inventory") }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Boxes), {
              size: 16,
              "stroke-width": 1.8,
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span data-v-1efbf279${_scopeId}>Inventory</span>`);
          } else return [createVNode(unref(Boxes), {
            size: 16,
            "stroke-width": 1.8,
            "aria-hidden": "true"
          }), createVNode("span", null, "Inventory")];
        }),
        _: 1
      }, _parent));
      _push(`</li><li data-v-1efbf279>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/customers",
        class: ["nav-item", { "is-active": isActive("/admin/customers") }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Users), {
              size: 16,
              "stroke-width": 1.8,
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span data-v-1efbf279${_scopeId}>Customers</span>`);
          } else return [createVNode(unref(Users), {
            size: 16,
            "stroke-width": 1.8,
            "aria-hidden": "true"
          }), createVNode("span", null, "Customers")];
        }),
        _: 1
      }, _parent));
      _push(`</li><li data-v-1efbf279>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/promotions",
        class: ["nav-item", { "is-active": isActive("/admin/promotions") }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(BadgePercent), {
              size: 16,
              "stroke-width": 1.8,
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span data-v-1efbf279${_scopeId}>Promotions</span>`);
          } else return [createVNode(unref(BadgePercent), {
            size: 16,
            "stroke-width": 1.8,
            "aria-hidden": "true"
          }), createVNode("span", null, "Promotions")];
        }),
        _: 1
      }, _parent));
      _push(`</li><li data-v-1efbf279>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/price-lists",
        class: ["nav-item", { "is-active": isActive("/admin/price-lists") }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(ReceiptText), {
              size: 16,
              "stroke-width": 1.8,
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span data-v-1efbf279${_scopeId}>Price lists</span>`);
          } else return [createVNode(unref(ReceiptText), {
            size: 16,
            "stroke-width": 1.8,
            "aria-hidden": "true"
          }), createVNode("span", null, "Price lists")];
        }),
        _: 1
      }, _parent));
      _push(`</li></ul><p class="eyebrow nav-eyebrow" data-v-1efbf279>Extensions</p><ul class="nav-list" data-v-1efbf279><li data-v-1efbf279>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/analytics",
        class: ["nav-item", { "is-active": isActive("/admin/analytics") }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(ChartLine), {
              size: 16,
              "stroke-width": 1.8,
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span data-v-1efbf279${_scopeId}>Analytics</span>`);
          } else return [createVNode(unref(ChartLine), {
            size: 16,
            "stroke-width": 1.8,
            "aria-hidden": "true"
          }), createVNode("span", null, "Analytics")];
        }),
        _: 1
      }, _parent));
      _push(`</li><li data-v-1efbf279>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/reviews",
        class: ["nav-item", { "is-active": isActive("/admin/reviews") }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(MessageSquareText), {
              size: 16,
              "stroke-width": 1.8,
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span data-v-1efbf279${_scopeId}>Reviews</span>`);
          } else return [createVNode(unref(MessageSquareText), {
            size: 16,
            "stroke-width": 1.8,
            "aria-hidden": "true"
          }), createVNode("span", null, "Reviews")];
        }),
        _: 1
      }, _parent));
      _push(`</li></ul><div class="sidebar__bottom" data-v-1efbf279><ul class="nav-list" data-v-1efbf279><li data-v-1efbf279>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/settings",
        class: ["nav-item", { "is-active": isActive("/admin/settings") }]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Settings), {
              size: 16,
              "stroke-width": 1.8,
              "aria-hidden": "true"
            }, null, _parent2, _scopeId));
            _push2(`<span data-v-1efbf279${_scopeId}>Settings</span>`);
          } else return [createVNode(unref(Settings), {
            size: 16,
            "stroke-width": 1.8,
            "aria-hidden": "true"
          }), createVNode("span", null, "Settings")];
        }),
        _: 1
      }, _parent));
      _push(`</li></ul>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/admin/settings/profile",
        class: "sidebar__user"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_UiAvatar, {
              name: unref(displayName),
              size: 26
            }, null, _parent2, _scopeId));
            _push2(`<span class="sidebar__user-name" data-v-1efbf279${_scopeId}>${ssrInterpolate(unref(displayName))}</span>`);
          } else return [createVNode(_component_UiAvatar, {
            name: unref(displayName),
            size: 26
          }, null, 8, ["name"]), createVNode("span", { class: "sidebar__user-name" }, toDisplayString(unref(displayName)), 1)];
        }),
        _: 1
      }, _parent));
      _push(`</div></nav></aside>`);
    };
  }
});
var _sfc_setup$1 = Sidebar_vue_vue_type_script_setup_true_lang_default.setup;
Sidebar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/Sidebar.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Sidebar_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Sidebar_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-1efbf279"]]), { __name: "AdminSidebar" });
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_AdminSidebar = Sidebar_default;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "admin-shell" }, _attrs))} data-v-7779156e><a href="#admin-main" class="skip-link" data-v-7779156e>Skip to content</a>`);
  _push(ssrRenderComponent(_component_AdminSidebar, null, null, _parent));
  _push(`<main id="admin-main" class="admin-content" data-v-7779156e>`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</main></div>`);
}
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/admin.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var admin_default = /* @__PURE__ */ _plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender], ["__scopeId", "data-v-7779156e"]]);

export { admin_default as default };
//# sourceMappingURL=admin-DJFaZ_BN.mjs.map
