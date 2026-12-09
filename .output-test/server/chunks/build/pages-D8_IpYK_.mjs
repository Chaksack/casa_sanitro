import { _ as _plugin_vue_export_helper_default, b as useSeoMeta, B as Button_default, N as NuxtLink, s as ssrRenderList$2, v as renderList$2 } from '../virtual/entry.mjs';
import { P as ProductCard_default } from './ProductCard-CmqpsrHY.mjs';
import { D as DeptMark_default } from './DeptMark-BJ0gzvDO.mjs';
import { u as useRegion } from './quick-add-EAizOBhm.mjs';
import { D as DEPARTMENTS } from './departments-BNfw2Uxr.mjs';
import { u as useStoreFetch } from './Image-BhDJ_NnQ.mjs';
import { defineComponent, withAsyncContext, computed, mergeProps, unref, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, Fragment, resolveDynamicComponent, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrRenderVNode } from 'vue/server-renderer';
import { ShieldCheck, Truck, Wrench, HardHat } from '@lucide/vue';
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
import './cart-6j_NexQh.mjs';

var index_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    useSeoMeta({
      title: "Parwani \xB7 Casa Sanitro and Electrowe",
      description: "Two departments, one store. Casa Sanitro for plumbing and electrical supplies; Electrowe for home appliances, office electronics and backup power. Delivered across Ghana.",
      ogTitle: "Parwani",
      ogDescription: "Casa Sanitro for plumbing and electrical. Electrowe for electronics and appliances."
    });
    const img = (handle) => `/images/products/${handle}.svg`;
    const { regionQuery } = useRegion();
    const [all, ...deptRails] = ([__temp, __restore] = withAsyncContext(() => Promise.all([useStoreFetch("/api/store/products", {
      key: "home-all",
      query: computed(() => ({
        limit: 50,
        order: "newest",
        regionId: regionQuery.value
      })),
      default: () => ({ data: [] })
    }, "$QD8d9NkvSp"), ...DEPARTMENTS.map((d) => useStoreFetch("/api/store/products", {
      key: `home-dept-${d.handle}`,
      query: computed(() => ({
        category: d.handle,
        order: "newest",
        limit: 8,
        regionId: regionQuery.value
      })),
      default: () => ({ data: [] })
    }, "$36R8oiM1IC"))])), __temp = await __temp, __restore(), __temp);
    const deals = computed(() => all.data.value.data.filter((p) => p.price && p.price.originalAmount > p.price.amount).sort((a, b) => b.price.originalAmount - b.price.amount - (a.price.originalAmount - a.price.amount)).slice(0, 8));
    const scenes = {
      "casa-sanitro": [
        "close-coupled-wc",
        "basin-mixer-tap",
        "consumer-unit-rcd"
      ],
      electrowe: [
        "inverter-split-ac",
        "smart-tv-55",
        "ups-1500va"
      ]
    };
    const departments = DEPARTMENTS.map((d, i) => ({
      ...d,
      products: deptRails[i].data,
      scene: scenes[d.handle]
    }));
    const wallLinks = (d) => d.sections.flatMap((s) => s.links);
    const projects = [
      {
        handle: "trade-essentials",
        title: "Trade Essentials",
        text: "Pipe, cable, fittings and fixtures from Casa Sanitro.",
        image: "twin-earth-cable-100m"
      },
      {
        handle: "home-comfort",
        title: "Home Comfort",
        text: "Air conditioners, fans, freezers and microwaves.",
        image: "standing-fan"
      },
      {
        handle: "office-setup",
        title: "Office Setup",
        text: "Printers, monitors and a UPS for every desk.",
        image: "full-hd-monitor"
      },
      {
        handle: "stay-powered",
        title: "Stay Powered",
        text: "Stabilisers and surge protection for lights-out days.",
        image: "voltage-stabiliser"
      }
    ];
    const promises = [
      {
        icon: ShieldCheck,
        title: "Genuine stock",
        note: "Warranty",
        text: "Manufacturer warranty on every appliance and fitting, and we handle the claims."
      },
      {
        icon: Truck,
        title: "Fast delivery",
        note: "1\u20134 days",
        text: "Same or next day in Accra and Tema, 2\u20134 working days across Ghana."
      },
      {
        icon: Wrench,
        title: "Installation",
        note: "On request",
        text: "Vetted plumbers, electricians and technicians to fit what you buy."
      },
      {
        icon: HardHat,
        title: "Trade pricing",
        note: "Contractors",
        text: "Volume pricing, collection in Tema and monthly credit once approved."
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiButton = Button_default;
      const _component_NuxtLink = NuxtLink;
      const _component_StoreProductCard = ProductCard_default;
      const _component_StoreDeptMark = DeptMark_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "home" }, _attrs))} data-v-d21794ab><section class="hero" aria-labelledby="hero-title" data-v-d21794ab><div class="hero__text" data-v-d21794ab><p class="eyebrow" data-v-d21794ab>Two departments, one store</p><h1 id="hero-title" class="hero__title" data-v-d21794ab>Fit it, wire it, plug it in.</h1><p class="hero__lead" data-v-d21794ab>Casa Sanitro for plumbing and electrical. Electrowe for electronics and appliances. Delivered across Ghana.</p><div class="hero__actions" data-v-d21794ab>`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "primary",
        to: ("DEPARTMENTS" in _ctx ? _ctx.DEPARTMENTS : unref(DEPARTMENTS))[0].to
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`Shop Casa Sanitro`);
          else return [createTextVNode("Shop Casa Sanitro")];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiButton, { to: ("DEPARTMENTS" in _ctx ? _ctx.DEPARTMENTS : unref(DEPARTMENTS))[1].to }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`Shop Electrowe`);
          else return [createTextVNode("Shop Electrowe")];
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="hero__utility" data-v-d21794ab>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/about#trade" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`Trade pricing for contractors`);
          else return [createTextVNode("Trade pricing for contractors")];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/about#visit" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`Collect in Tema or Osu`);
          else return [createTextVNode("Collect in Tema or Osu")];
        }),
        _: 1
      }, _parent));
      _push(`</div></div>`);
      if (unref(deals).length) {
        _push(`<div class="frame" data-v-d21794ab><div class="frame__window" data-v-d21794ab><div class="pair" data-v-d21794ab><h2 class="pair__title" data-v-d21794ab>Deals of the week</h2><p class="pair__sub" data-v-d21794ab>Up to 25% off heaters, backup power and appliances.</p></div><ul class="rail" data-v-d21794ab><!--[-->`);
        ssrRenderList$2(unref(deals), (p, i) => {
          _push(`<li data-v-d21794ab>`);
          _push(ssrRenderComponent(_component_StoreProductCard, {
            product: p,
            eager: i < 2
          }, null, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--></ul></div></div>`);
      } else _push(`<!---->`);
      _push(`</section><section class="chapter" aria-labelledby="index-title" data-v-d21794ab><div class="pair" data-v-d21794ab><h2 id="index-title" class="pair__title" data-v-d21794ab>Shop by category</h2><p class="pair__sub" data-v-d21794ab>Every aisle, across both departments.</p></div><nav class="wall" aria-label="All categories" data-v-d21794ab><!--[-->`);
      ssrRenderList$2("DEPARTMENTS" in _ctx ? _ctx.DEPARTMENTS : unref(DEPARTMENTS), (d) => {
        _push(`<div class="${ssrRenderClass([`wall__para--${d.handle}`, "wall__para"])}" data-v-d21794ab>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: d.to,
          class: "wall__dept"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_StoreDeptMark, {
                department: d,
                size: 26
              }, null, _parent2, _scopeId));
              _push2(`${ssrInterpolate(d.name)}`);
            } else return [createVNode(_component_StoreDeptMark, {
              department: d,
              size: 26
            }, null, 8, ["department"]), createTextVNode(toDisplayString(d.name), 1)];
          }),
          _: 2
        }, _parent));
        _push(`<!--[-->`);
        ssrRenderList$2(wallLinks(d), (l) => {
          _push(`<!--[-->`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: l.to,
            class: "wall__link"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`${ssrInterpolate(l.label)}`);
              else return [createTextVNode(toDisplayString(l.label), 1)];
            }),
            _: 2
          }, _parent));
          _push(`${ssrInterpolate(" ")}<!--]-->`);
        });
        _push(`<!--]--></div>`);
      });
      _push(`<!--]--></nav></section><section class="chapter" aria-labelledby="depts-title" data-v-d21794ab><div class="pair" data-v-d21794ab><h2 id="depts-title" class="pair__title" data-v-d21794ab>Two departments</h2><p class="pair__sub" data-v-d21794ab>One account, one basket and one delivery for both.</p></div><ul class="depts" data-v-d21794ab><!--[-->`);
      ssrRenderList$2(unref(departments), (d) => {
        _push(`<li data-v-d21794ab>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: d.to,
          class: ["shell", `shell--${d.handle}`]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span class="shell__text" data-v-d21794ab${_scopeId}><span class="shell__title" data-v-d21794ab${_scopeId}><img${ssrRenderAttr("src", d.logo.src)}${ssrRenderAttr("alt", d.name)}${ssrRenderAttr("width", d.logo.width)}${ssrRenderAttr("height", d.logo.height)} loading="lazy" class="shell__logo" data-v-d21794ab${_scopeId}></span><span class="shell__desc" data-v-d21794ab${_scopeId}>${ssrInterpolate(d.description)}</span><span class="shell__more" data-v-d21794ab${_scopeId}>Shop ${ssrInterpolate(d.name)}</span></span><span class="shell__scene" aria-hidden="true" data-v-d21794ab${_scopeId}><!--[-->`);
              ssrRenderList$2(d.scene, (s, i) => {
                _push2(`<img${ssrRenderAttr("src", img(s))} alt="" width="200" height="250" loading="lazy" class="${ssrRenderClass([`scene-img--${i}`, "scene-img"])}" data-v-d21794ab${_scopeId}>`);
              });
              _push2(`<!--]--></span>`);
            } else return [createVNode("span", { class: "shell__text" }, [
              createVNode("span", { class: "shell__title" }, [createVNode("img", {
                src: d.logo.src,
                alt: d.name,
                width: d.logo.width,
                height: d.logo.height,
                loading: "lazy",
                class: "shell__logo"
              }, null, 8, [
                "src",
                "alt",
                "width",
                "height"
              ])]),
              createVNode("span", { class: "shell__desc" }, toDisplayString(d.description), 1),
              createVNode("span", { class: "shell__more" }, "Shop " + toDisplayString(d.name), 1)
            ]), createVNode("span", {
              class: "shell__scene",
              "aria-hidden": "true"
            }, [(openBlock(true), createBlock(Fragment, null, renderList$2(d.scene, (s, i) => {
              return openBlock(), createBlock("img", {
                key: s,
                src: img(s),
                alt: "",
                width: "200",
                height: "250",
                loading: "lazy",
                class: ["scene-img", `scene-img--${i}`]
              }, null, 10, ["src"]);
            }), 128))])];
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></section><!--[-->`);
      ssrRenderList$2(unref(departments), (d) => {
        _push(`<section class="chapter chapter--tight"${ssrRenderAttr("aria-labelledby", `rail-${d.handle}`)} data-v-d21794ab><div class="pair pair--row" data-v-d21794ab><div data-v-d21794ab><h2${ssrRenderAttr("id", `rail-${d.handle}`)} class="pair__title" data-v-d21794ab>New at ${ssrInterpolate(d.name)}</h2><p class="pair__sub" data-v-d21794ab>${ssrInterpolate(d.short)}</p></div>`);
        _push(ssrRenderComponent(_component_UiButton, { to: d.to }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Shop all`);
            else return [createTextVNode("Shop all")];
          }),
          _: 2
        }, _parent));
        _push(`</div>`);
        if (d.products.value.data.length) {
          _push(`<ul class="rail" data-v-d21794ab><!--[-->`);
          ssrRenderList$2(d.products.value.data, (p) => {
            _push(`<li data-v-d21794ab>`);
            _push(ssrRenderComponent(_component_StoreProductCard, { product: p }, null, _parent));
            _push(`</li>`);
          });
          _push(`<!--]--></ul>`);
        } else _push(`<!---->`);
        _push(`</section>`);
      });
      _push(`<!--]--><section class="chapter" aria-labelledby="projects-title" data-v-d21794ab><div class="pair pair--row" data-v-d21794ab><div data-v-d21794ab><h2 id="projects-title" class="pair__title" data-v-d21794ab>Shop by project</h2><p class="pair__sub" data-v-d21794ab>Ready-made lists for the house, the site and the office.</p></div>`);
      _push(ssrRenderComponent(_component_UiButton, { to: "/collections" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`All collections`);
          else return [createTextVNode("All collections")];
        }),
        _: 1
      }, _parent));
      _push(`</div><ul class="projects" data-v-d21794ab><!--[-->`);
      ssrRenderList$2(projects, (c) => {
        _push(`<li data-v-d21794ab>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: `/collections/${c.handle}`,
          class: "project"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`<img${ssrRenderAttr("src", img(c.image))} alt="" width="240" height="300" loading="lazy" class="project__img" data-v-d21794ab${_scopeId}><span class="project__title" data-v-d21794ab${_scopeId}>${ssrInterpolate(c.title)}</span><span class="project__desc" data-v-d21794ab${_scopeId}>${ssrInterpolate(c.text)}</span>`);
            else return [
              createVNode("img", {
                src: img(c.image),
                alt: "",
                width: "240",
                height: "300",
                loading: "lazy",
                class: "project__img"
              }, null, 8, ["src"]),
              createVNode("span", { class: "project__title" }, toDisplayString(c.title), 1),
              createVNode("span", { class: "project__desc" }, toDisplayString(c.text), 1)
            ];
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></section><section class="chapter" aria-labelledby="promises-title" data-v-d21794ab><div class="pair" data-v-d21794ab><h2 id="promises-title" class="pair__title" data-v-d21794ab>Why shop at Parwani</h2><p class="pair__sub" data-v-d21794ab>What comes with every order.</p></div><ul class="promises" data-v-d21794ab><!--[-->`);
      ssrRenderList$2(promises, (p) => {
        _push(`<li class="glass" data-v-d21794ab><span class="glass__head" data-v-d21794ab><span class="glass__title" data-v-d21794ab>`);
        ssrRenderVNode(_push, createVNode(resolveDynamicComponent(p.icon), {
          size: 16,
          "stroke-width": 1.8,
          "aria-hidden": "true"
        }, null), _parent);
        _push(` ${ssrInterpolate(p.title)}</span><span class="glass__note" data-v-d21794ab>${ssrInterpolate(p.note)}</span></span><span class="glass__text" data-v-d21794ab>${ssrInterpolate(p.text)}</span></li>`);
      });
      _push(`<!--]--></ul></section><section class="final" aria-labelledby="final-title" data-v-d21794ab><h2 id="final-title" class="final__title" data-v-d21794ab>Trade prices for plumbers, electricians and contractors.</h2><p class="final__sub" data-v-d21794ab>Bulk orders held at the Casa Sanitro counter in Tema, delivery to site, monthly credit.</p><div class="hero__actions" data-v-d21794ab>`);
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "primary",
        to: "/about#trade"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`Open a trade account`);
          else return [createTextVNode("Open a trade account")];
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiButton, { to: "/about#visit" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`Visit Tema or Osu`);
          else return [createTextVNode("Visit Tema or Osu")];
        }),
        _: 1
      }, _parent));
      _push(`</div></section></div>`);
    };
  }
});
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var pages_default = /* @__PURE__ */ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-d21794ab"]]);

export { pages_default as default };
//# sourceMappingURL=pages-D8_IpYK_.mjs.map
