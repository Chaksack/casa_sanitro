import { L as Listing_default } from './Listing-DQubnlRq.mjs';
import { a as useRoute, b as useSeoMeta } from '../virtual/entry.mjs';
import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderComponent } from 'vue/server-renderer';
import './Input-7YGn3pe3.mjs';
import './ProductGrid-BbyAU8EA.mjs';
import './ProductCard-CmqpsrHY.mjs';
import './Image-BhDJ_NnQ.mjs';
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
import './quick-add-EAizOBhm.mjs';
import './cart-6j_NexQh.mjs';
import 'pinia';
import '@lucide/vue';
import 'node:module';
import 'node:zlib';
import 'node:stream';
import 'node:util';
import 'node:net';
import 'vue-router';

var shop_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "shop",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const term = computed(() => typeof route.query.q === "string" ? route.query.q.trim() : "");
    useSeoMeta({
      title: () => term.value ? `\u201C${term.value}\u201D \xB7 Parwani` : "Shop \xB7 Parwani",
      description: "Everything at Parwani: plumbing and electrical from Casa Sanitro, electronics and appliances from Electrowe.",
      robots: () => term.value ? "noindex" : void 0
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(Listing_default, mergeProps({
        title: unref(term) ? `Results for \u201C${unref(term)}\u201D` : "Shop",
        description: unref(term) ? "Products matching your search across Casa Sanitro and Electrowe." : "Both departments, Casa Sanitro and Electrowe, in stock and shipping from Tema.",
        crumbs: unref(term) ? [{
          label: "Shop",
          to: "/shop"
        }, { label: "Search" }] : [{ label: "Shop" }]
      }, _attrs), null, _parent));
    };
  }
});
var _sfc_setup = shop_vue_vue_type_script_setup_true_lang_default.setup;
shop_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/shop.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var shop_default = shop_vue_vue_type_script_setup_true_lang_default;

export { shop_default as default };
//# sourceMappingURL=shop-C8Nu6VSL.mjs.map
