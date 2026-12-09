import { L as Listing_default } from './Listing-DQubnlRq.mjs';
import { _ as _plugin_vue_export_helper_default, a as useRoute, c as createError, b as useSeoMeta, f as useHead, N as NuxtLink, s as ssrRenderList$2, v as renderList$2 } from '../virtual/entry.mjs';
import { u as useStoreFetch } from './Image-BhDJ_NnQ.mjs';
import { d as departmentForCategory } from './departments-BNfw2Uxr.mjs';
import { defineComponent, computed, withAsyncContext, unref, withCtx, createVNode, openBlock, createBlock, toDisplayString, createCommentVNode, Fragment, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
import './Input-7YGn3pe3.mjs';
import './ProductGrid-BbyAU8EA.mjs';
import './ProductCard-CmqpsrHY.mjs';
import './quick-add-EAizOBhm.mjs';
import './cart-6j_NexQh.mjs';
import 'pinia';
import '../nitro/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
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
import 'node:url';
import 'ipx';
import '@lucide/vue';
import 'node:module';
import 'node:zlib';
import 'node:stream';
import 'node:util';
import 'node:net';
import 'vue-router';

var ____handle__vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "[...handle]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const path = computed(() => (Array.isArray(route.params.handle) ? route.params.handle : [route.params.handle]).filter(Boolean));
    const leaf = computed(() => {
      var _a;
      return (_a = path.value[path.value.length - 1]) != null ? _a : "";
    });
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
    const children = computed(() => data.value.data.filter((c) => {
      var _a;
      return c.parentId === ((_a = category.value) == null ? void 0 : _a.id);
    }));
    const crumbs = computed(() => trail.value.map((c, i) => ({
      label: c.name,
      to: i < trail.value.length - 1 ? `/categories/${trail.value.slice(0, i + 1).map((x) => x.handle).join("/")}` : void 0
    })));
    const department = computed(() => category.value ? departmentForCategory(category.value.handle) : void 0);
    const isDepartment = computed(() => {
      var _a, _b;
      return ((_a = department.value) == null ? void 0 : _a.handle) === ((_b = category.value) == null ? void 0 : _b.handle);
    });
    useSeoMeta({
      title: () => {
        var _a, _b;
        return `${(_b = (_a = category.value) == null ? void 0 : _a.name) != null ? _b : "Category"} \xB7 Parwani`;
      },
      description: () => {
        var _a, _b;
        return (_b = (_a = category.value) == null ? void 0 : _a.description) != null ? _b : void 0;
      }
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
      var _a;
      const _component_StoreListing = Listing_default;
      const _component_NuxtLink = NuxtLink;
      if (unref(category)) {
        _push(`<div${ssrRenderAttrs(_attrs)} data-v-ba4239ef>`);
        _push(ssrRenderComponent(_component_StoreListing, {
          category: unref(category).handle,
          title: unref(category).name,
          description: unref(category).description,
          crumbs: unref(crumbs),
          logo: unref(isDepartment) ? (_a = unref(department)) == null ? void 0 : _a.logo : void 0
        }, {
          intro: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              if (unref(department) && unref(isDepartment)) _push2(`<p class="dept-note" data-v-ba4239ef${_scopeId}>A Parwani department for ${ssrInterpolate(unref(department).short.toLowerCase())}</p>`);
              else if (unref(department)) _push2(ssrRenderComponent(_component_NuxtLink, {
                to: unref(department).to,
                class: "dept-part"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) _push3(`<span data-v-ba4239ef${_scopeId2}>Part of</span><img${ssrRenderAttr("src", unref(department).logo.src)}${ssrRenderAttr("alt", unref(department).name)}${ssrRenderAttr("width", unref(department).logo.width)}${ssrRenderAttr("height", unref(department).logo.height)} class="dept-part__logo" data-v-ba4239ef${_scopeId2}>`);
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
              }, _parent2, _scopeId));
              else _push2(`<!---->`);
              if (unref(children).length) {
                _push2(`<nav class="subcats" aria-label="Subcategories" data-v-ba4239ef${_scopeId}><!--[-->`);
                ssrRenderList$2(unref(children), (c) => {
                  _push2(ssrRenderComponent(_component_NuxtLink, {
                    key: c.id,
                    to: `${unref(route).path.replace(/\/$/, "")}/${c.handle}`,
                    class: "subcat"
                  }, {
                    default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                      if (_push3) _push3(`${ssrInterpolate(c.name)}`);
                      else return [createTextVNode(toDisplayString(c.name), 1)];
                    }),
                    _: 2
                  }, _parent2, _scopeId));
                });
                _push2(`<!--]--></nav>`);
              } else _push2(`<!---->`);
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
var _sfc_setup = ____handle__vue_vue_type_script_setup_true_lang_default.setup;
____handle__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/categories/[...handle].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ____handle__default = /* @__PURE__ */ _plugin_vue_export_helper_default(____handle__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-ba4239ef"]]);

export { ____handle__default as default };
//# sourceMappingURL=_...handle_-B3UvNfrh.mjs.map
