import { _ as _plugin_vue_export_helper_default, b as useSeoMeta, s as ssrRenderList$2, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useStoreFetch, I as Image_default } from './Image-BhDJ_NnQ.mjs';
import { defineComponent, withAsyncContext, mergeProps, unref, withCtx, createVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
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

var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    useSeoMeta({ title: "Collections \xB7 Parwani" });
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
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_StoreImage, {
                src: c.thumbnail,
                alt: c.title,
                seed: c.handle,
                ratio: "3 / 2"
              }, null, _parent2, _scopeId));
              _push2(`<div class="tile__text" data-v-379ab1c9${_scopeId}><h2 class="lead" data-v-379ab1c9${_scopeId}>${ssrInterpolate(c.title)}</h2><p class="muted" data-v-379ab1c9${_scopeId}>${ssrInterpolate(c.description)}</p><p class="meta num" data-v-379ab1c9${_scopeId}>${ssrInterpolate(c.productCount)} products</p></div>`);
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
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/collections/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var collections_default = /* @__PURE__ */ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-379ab1c9"]]);

export { collections_default as default };
//# sourceMappingURL=collections-CBmOOqWq.mjs.map
