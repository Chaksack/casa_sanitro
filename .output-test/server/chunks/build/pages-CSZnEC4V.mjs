import { _ as _plugin_vue_export_helper_default, b as useSeoMeta, B as Button_default, N as NuxtLink, s as ssrRenderList$2, v as renderList$2 } from '../virtual/entry.mjs';
import { P as ProductCard_default } from './ProductCard-CmqpsrHY.mjs';
import { u as useRegion } from './quick-add-EAizOBhm.mjs';
import { D as DEPARTMENTS } from './departments-BEyD_dU0.mjs';
import { u as useStoreFetch } from './Image-BhDJ_NnQ.mjs';
import { defineComponent, withAsyncContext, computed, mergeProps, unref, withCtx, createTextVNode, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, resolveDynamicComponent, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderClass, ssrRenderAttr, ssrInterpolate, ssrRenderVNode } from 'vue/server-renderer';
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
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "home" }, _attrs))} data-v-376411d0><section class="hero" aria-labelledby="hero-title" data-v-376411d0><div class="hero__text" data-v-376411d0><p class="eyebrow" data-v-376411d0>Two departments, one store</p><h1 id="hero-title" class="hero__title" data-v-376411d0>Fit it, wire it, plug it in.</h1><p class="hero__lead" data-v-376411d0>Casa Sanitro for plumbing and electrical. Electrowe for electronics and appliances. Delivered across Ghana.</p><div class="hero__actions" data-v-376411d0>`);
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
      _push(`</div><div class="hero__utility" data-v-376411d0>`);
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
        _push(`<div class="frame" data-v-376411d0><div class="frame__window" data-v-376411d0><div class="pair" data-v-376411d0><h2 class="pair__title" data-v-376411d0>Deals of the week</h2><p class="pair__sub" data-v-376411d0>Up to 25% off heaters, backup power and appliances.</p></div><ul class="rail" data-v-376411d0><!--[-->`);
        ssrRenderList$2(unref(deals), (p, i) => {
          _push(`<li data-v-376411d0>`);
          _push(ssrRenderComponent(_component_StoreProductCard, {
            product: p,
            eager: i < 2
          }, null, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--></ul></div></div>`);
      } else _push(`<!---->`);
      _push(`</section><section class="chapter" aria-labelledby="index-title" data-v-376411d0><div class="pair" data-v-376411d0><h2 id="index-title" class="pair__title" data-v-376411d0>Shop by category</h2><p class="pair__sub" data-v-376411d0>Every aisle in both departments, from pipe to printers.</p></div><div class="cat-blocks" data-v-376411d0><!--[-->`);
      ssrRenderList$2("DEPARTMENTS" in _ctx ? _ctx.DEPARTMENTS : unref(DEPARTMENTS), (d) => {
        _push(`<div class="${ssrRenderClass([`cat-block--${d.handle}`, "cat-block"])}" data-v-376411d0><div class="cat-block__head" data-v-376411d0>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: d.to,
          class: "cat-block__brand"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`<img${ssrRenderAttr("src", d.logo.src)}${ssrRenderAttr("alt", d.name)}${ssrRenderAttr("width", d.logo.width)}${ssrRenderAttr("height", d.logo.height)} loading="lazy" class="cat-block__logo" data-v-376411d0${_scopeId}>`);
            else return [createVNode("img", {
              src: d.logo.src,
              alt: d.name,
              width: d.logo.width,
              height: d.logo.height,
              loading: "lazy",
              class: "cat-block__logo"
            }, null, 8, [
              "src",
              "alt",
              "width",
              "height"
            ])];
          }),
          _: 2
        }, _parent));
        _push(`<p class="cat-block__short" data-v-376411d0>${ssrInterpolate(d.short)}</p>`);
        _push(ssrRenderComponent(_component_UiButton, {
          to: d.to,
          size: "sm",
          class: "cat-block__all"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Shop all ${ssrInterpolate(d.name)}`);
            else return [createTextVNode("Shop all " + toDisplayString(d.name), 1)];
          }),
          _: 2
        }, _parent));
        _push(`</div><!--[-->`);
        ssrRenderList$2(d.sections, (sec) => {
          _push(`<nav class="cat-row"${ssrRenderAttr("aria-label", `${d.name}: ${sec.label}`)} data-v-376411d0>`);
          if (d.sections.length > 1) _push(ssrRenderComponent(_component_NuxtLink, {
            to: sec.to,
            class: "cat-row__label"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`${ssrInterpolate(sec.label)}`);
              else return [createTextVNode(toDisplayString(sec.label), 1)];
            }),
            _: 2
          }, _parent));
          else _push(`<!---->`);
          _push(`<ul class="${ssrRenderClass([`cat-grid--${sec.links.length}`, "cat-grid"])}" data-v-376411d0><!--[-->`);
          ssrRenderList$2(sec.links, (l) => {
            _push(`<li data-v-376411d0>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: l.to,
              class: "cat-tile"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`<span class="cat-tile__img" data-v-376411d0${_scopeId}>`);
                  if (l.image) _push2(`<img${ssrRenderAttr("src", img(l.image))} alt="" width="200" height="250" loading="lazy" data-v-376411d0${_scopeId}>`);
                  else _push2(`<!---->`);
                  _push2(`</span><span class="cat-tile__text" data-v-376411d0${_scopeId}><span class="cat-tile__name" data-v-376411d0${_scopeId}>${ssrInterpolate(l.label)}</span>`);
                  if (l.blurb) _push2(`<span class="cat-tile__blurb" data-v-376411d0${_scopeId}>${ssrInterpolate(l.blurb)}</span>`);
                  else _push2(`<!---->`);
                  _push2(`</span>`);
                } else return [createVNode("span", { class: "cat-tile__img" }, [l.image ? (openBlock(), createBlock("img", {
                  key: 0,
                  src: img(l.image),
                  alt: "",
                  width: "200",
                  height: "250",
                  loading: "lazy"
                }, null, 8, ["src"])) : createCommentVNode("", true)]), createVNode("span", { class: "cat-tile__text" }, [createVNode("span", { class: "cat-tile__name" }, toDisplayString(l.label), 1), l.blurb ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "cat-tile__blurb"
                }, toDisplayString(l.blurb), 1)) : createCommentVNode("", true)])];
              }),
              _: 2
            }, _parent));
            _push(`</li>`);
          });
          _push(`<!--]--></ul></nav>`);
        });
        _push(`<!--]--></div>`);
      });
      _push(`<!--]--></div></section><section class="chapter" aria-labelledby="depts-title" data-v-376411d0><div class="pair" data-v-376411d0><h2 id="depts-title" class="pair__title" data-v-376411d0>Two departments</h2><p class="pair__sub" data-v-376411d0>One account, one basket and one delivery for both.</p></div><ul class="depts" data-v-376411d0><!--[-->`);
      ssrRenderList$2(unref(departments), (d) => {
        _push(`<li data-v-376411d0>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: d.to,
          class: ["shell", `shell--${d.handle}`]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span class="shell__text" data-v-376411d0${_scopeId}><span class="shell__title" data-v-376411d0${_scopeId}><img${ssrRenderAttr("src", d.logo.src)}${ssrRenderAttr("alt", d.name)}${ssrRenderAttr("width", d.logo.width)}${ssrRenderAttr("height", d.logo.height)} loading="lazy" class="shell__logo" data-v-376411d0${_scopeId}></span><span class="shell__desc" data-v-376411d0${_scopeId}>${ssrInterpolate(d.description)}</span><span class="shell__more" data-v-376411d0${_scopeId}>Shop ${ssrInterpolate(d.name)}</span></span><span class="shell__scene" aria-hidden="true" data-v-376411d0${_scopeId}><!--[-->`);
              ssrRenderList$2(d.scene, (s, i) => {
                _push2(`<img${ssrRenderAttr("src", img(s))} alt="" width="200" height="250" loading="lazy" class="${ssrRenderClass([`scene-img--${i}`, "scene-img"])}" data-v-376411d0${_scopeId}>`);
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
        _push(`<section class="chapter chapter--tight"${ssrRenderAttr("aria-labelledby", `rail-${d.handle}`)} data-v-376411d0><div class="pair pair--row" data-v-376411d0><div data-v-376411d0><h2${ssrRenderAttr("id", `rail-${d.handle}`)} class="pair__title" data-v-376411d0>New at ${ssrInterpolate(d.name)}</h2><p class="pair__sub" data-v-376411d0>${ssrInterpolate(d.short)}</p></div>`);
        _push(ssrRenderComponent(_component_UiButton, { to: d.to }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Shop all`);
            else return [createTextVNode("Shop all")];
          }),
          _: 2
        }, _parent));
        _push(`</div>`);
        if (d.products.value.data.length) {
          _push(`<ul class="rail" data-v-376411d0><!--[-->`);
          ssrRenderList$2(d.products.value.data, (p) => {
            _push(`<li data-v-376411d0>`);
            _push(ssrRenderComponent(_component_StoreProductCard, { product: p }, null, _parent));
            _push(`</li>`);
          });
          _push(`<!--]--></ul>`);
        } else _push(`<!---->`);
        _push(`</section>`);
      });
      _push(`<!--]--><section class="chapter" aria-labelledby="projects-title" data-v-376411d0><div class="pair pair--row" data-v-376411d0><div data-v-376411d0><h2 id="projects-title" class="pair__title" data-v-376411d0>Shop by project</h2><p class="pair__sub" data-v-376411d0>Ready-made lists for the house, the site and the office.</p></div>`);
      _push(ssrRenderComponent(_component_UiButton, { to: "/collections" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`All collections`);
          else return [createTextVNode("All collections")];
        }),
        _: 1
      }, _parent));
      _push(`</div><ul class="projects" data-v-376411d0><!--[-->`);
      ssrRenderList$2(projects, (c) => {
        _push(`<li data-v-376411d0>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: `/collections/${c.handle}`,
          class: "project"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`<img${ssrRenderAttr("src", img(c.image))} alt="" width="240" height="300" loading="lazy" class="project__img" data-v-376411d0${_scopeId}><span class="project__title" data-v-376411d0${_scopeId}>${ssrInterpolate(c.title)}</span><span class="project__desc" data-v-376411d0${_scopeId}>${ssrInterpolate(c.text)}</span>`);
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
      _push(`<!--]--></ul></section><section class="chapter" aria-labelledby="promises-title" data-v-376411d0><div class="pair" data-v-376411d0><h2 id="promises-title" class="pair__title" data-v-376411d0>Why shop at Parwani</h2><p class="pair__sub" data-v-376411d0>What comes with every order.</p></div><ul class="promises" data-v-376411d0><!--[-->`);
      ssrRenderList$2(promises, (p) => {
        _push(`<li class="glass" data-v-376411d0><span class="glass__head" data-v-376411d0><span class="glass__title" data-v-376411d0>`);
        ssrRenderVNode(_push, createVNode(resolveDynamicComponent(p.icon), {
          size: 16,
          "stroke-width": 1.8,
          "aria-hidden": "true"
        }, null), _parent);
        _push(` ${ssrInterpolate(p.title)}</span><span class="glass__note" data-v-376411d0>${ssrInterpolate(p.note)}</span></span><span class="glass__text" data-v-376411d0>${ssrInterpolate(p.text)}</span></li>`);
      });
      _push(`<!--]--></ul></section><section class="final" aria-labelledby="final-title" data-v-376411d0><h2 id="final-title" class="final__title" data-v-376411d0>Trade prices for plumbers, electricians and contractors.</h2><p class="final__sub" data-v-376411d0>Bulk orders held at the Casa Sanitro counter in Tema, delivery to site, monthly credit.</p><div class="hero__actions" data-v-376411d0>`);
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
var pages_default = /* @__PURE__ */ _plugin_vue_export_helper_default(index_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-376411d0"]]);

export { pages_default as default };
//# sourceMappingURL=pages-CSZnEC4V.mjs.map
