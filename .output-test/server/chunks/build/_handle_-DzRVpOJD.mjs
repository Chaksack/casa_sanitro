import { L as Listing_default } from './Listing-DQubnlRq.mjs';
import { a as useRoute, c as createError, b as useSeoMeta, f as useHead } from '../virtual/entry.mjs';
import { u as useStoreFetch } from './Image-BhDJ_NnQ.mjs';
import { defineComponent, computed, withAsyncContext, unref, mergeProps, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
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

var _handle__vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "[handle]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const handle = computed(() => String(route.params.handle));
    const { data, error } = ([__temp, __restore] = withAsyncContext(() => useStoreFetch(() => `/api/store/collections/${handle.value}`, { key: `collection-${handle.value}` }, "$aqcAndip_D")), __temp = await __temp, __restore(), __temp);
    if (error.value) throw createError({
      statusCode: 404,
      statusMessage: "Collection not found",
      fatal: true
    });
    useSeoMeta({
      title: () => {
        var _a, _b;
        return `${(_b = (_a = data.value) == null ? void 0 : _a.collection.title) != null ? _b : "Collection"} \xB7 Parwani`;
      },
      description: () => {
        var _a, _b;
        return (_b = (_a = data.value) == null ? void 0 : _a.collection.description) != null ? _b : void 0;
      }
    });
    useHead({ script: [{
      type: "application/ld+json",
      innerHTML: () => {
        var _a;
        return JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [{
            "@type": "ListItem",
            position: 1,
            name: "Collections",
            item: "/collections"
          }, {
            "@type": "ListItem",
            position: 2,
            name: (_a = data.value) == null ? void 0 : _a.collection.title
          }]
        });
      }
    }] });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_StoreListing = Listing_default;
      if (unref(data)) _push(ssrRenderComponent(_component_StoreListing, mergeProps({
        collection: unref(handle),
        title: unref(data).collection.title,
        description: unref(data).collection.description,
        crumbs: [{
          label: "Collections",
          to: "/collections"
        }, { label: unref(data).collection.title }]
      }, _attrs), null, _parent));
      else _push(`<!---->`);
    };
  }
});
var _sfc_setup = _handle__vue_vue_type_script_setup_true_lang_default.setup;
_handle__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/collections/[handle].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _handle__default = _handle__vue_vue_type_script_setup_true_lang_default;

export { _handle__default as default };
//# sourceMappingURL=_handle_-DzRVpOJD.mjs.map
