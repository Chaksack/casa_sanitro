import { _ as _plugin_vue_export_helper_default, a as useRoute, c as createError, b as useSeoMeta, f as useHead, N as NuxtLink, s as ssrRenderList$2, B as Button_default, i as useRuntimeConfig, u as useUserSession, n as navigateTo } from '../virtual/entry.mjs';
import { u as useStoreFetch, I as Image_default, s as storeFetch } from './Image-BhDJ_NnQ.mjs';
import { D as DeptMark_default } from './DeptMark-BJ0gzvDO.mjs';
import { u as useRegion, a as useWishlistStore, P as Price_default } from './quick-add-EAizOBhm.mjs';
import { Q as QuantityStepper_default } from './QuantityStepper-CkEJdxN2.mjs';
import { I as Input_default } from './Input-7YGn3pe3.mjs';
import { u as useCartStore, a as apiErrorMessage } from './cart-6j_NexQh.mjs';
import { P as ProductGrid_default } from './ProductGrid-BbyAU8EA.mjs';
import { d as departmentForCategory } from './departments-BNfw2Uxr.mjs';
import { defineComponent, computed, withAsyncContext, reactive, ref, mergeProps, withCtx, createTextVNode, unref, toDisplayString, createVNode, isRef, useModel, useId, mergeModels, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseEqual } from 'vue/server-renderer';
import { Heart } from '@lucide/vue';
import { ap as fromMinor } from '../nitro/nitro.mjs';
import { c as countryName } from '../_/countries.mjs';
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
import 'vue-router';
import 'pinia';
import './ProductCard-CmqpsrHY.mjs';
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

var Textarea_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Textarea",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({
    label: {},
    rows: {},
    placeholder: {},
    id: {},
    hint: {}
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
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "ui-field" }, _attrs))} data-v-048969c6>`);
      if (__props.label) _push(`<label${ssrRenderAttr("for", unref(inputId))} class="ui-field__label" data-v-048969c6>${ssrInterpolate(__props.label)}</label>`);
      else _push(`<!---->`);
      _push(`<textarea${ssrRenderAttr("id", unref(inputId))} class="ui-textarea"${ssrRenderAttr("rows", (_a = __props.rows) != null ? _a : 4)}${ssrRenderAttr("placeholder", __props.placeholder)} data-v-048969c6>${ssrInterpolate(model.value)}</textarea>`);
      if (__props.hint) _push(`<p class="meta" data-v-048969c6>${ssrInterpolate(__props.hint)}</p>`);
      else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup$2 = Textarea_vue_vue_type_script_setup_true_lang_default.setup;
Textarea_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/Textarea.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Textarea_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Textarea_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-048969c6"]]), { __name: "UiTextarea" });
function useCustomer() {
  const { session, fetch } = useUserSession();
  const customer = computed(() => {
    var _a, _b;
    return (_b = (_a = session.value) == null ? void 0 : _a.customer) != null ? _b : null;
  });
  const cartStore = useCartStore();
  async function afterAuth() {
    await fetch();
    if (cartStore.cart) await cartStore.updateCart({}).catch(() => void 0);
  }
  async function login(email, password) {
    await storeFetch("/api/store/auth/login", {
      method: "POST",
      body: {
        email,
        password
      }
    });
    await afterAuth();
  }
  async function register(body) {
    await storeFetch("/api/store/customers", {
      method: "POST",
      body
    });
    await afterAuth();
  }
  async function logout() {
    await storeFetch("/api/store/auth/logout", { method: "POST" });
    await fetch();
    cartStore.clear();
    await navigateTo("/");
  }
  return {
    customer,
    login,
    register,
    logout
  };
}
var Reviews_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Reviews",
  __ssrInlineRender: true,
  props: { handle: {} },
  async setup(__props) {
    var _a, _b;
    let __temp, __restore;
    const props = __props;
    const { data } = ([__temp, __restore] = withAsyncContext(() => useStoreFetch(() => `/api/store/products/${props.handle}/reviews`, {
      key: `reviews-${props.handle}`,
      server: false,
      default: () => ({
        data: [],
        count: 0,
        average: null
      })
    }, "$UyRSt9suih")), __temp = await __temp, __restore(), __temp);
    const { customer } = useCustomer();
    const open = ref(false);
    const form = reactive({
      authorName: (_b = (_a = customer.value) == null ? void 0 : _a.name) != null ? _b : "",
      rating: 5,
      title: "",
      body: ""
    });
    const sent = ref(false);
    const error = ref("");
    const stars = (n) => "\u2605".repeat(Math.round(n)) + "\u2606".repeat(5 - Math.round(n));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiButton = Button_default;
      const _component_UiInput = Input_default;
      const _component_UiTextarea = Textarea_default;
      _push(`<section${ssrRenderAttrs(mergeProps({
        class: "reviews",
        "aria-labelledby": "reviews-title"
      }, _attrs))} data-v-b48a1f3f><div class="reviews__head" data-v-b48a1f3f><h2 id="reviews-title" class="section-heading" data-v-b48a1f3f>Reviews</h2>`);
      if (unref(data).average) _push(`<p class="lead" data-v-b48a1f3f><span class="stars"${ssrRenderAttr("aria-label", `${unref(data).average} out of 5`)} data-v-b48a1f3f>${ssrInterpolate(stars(unref(data).average))}</span> ${ssrInterpolate(unref(data).average)} \xB7 ${ssrInterpolate(unref(data).count)} review${ssrInterpolate(unref(data).count === 1 ? "" : "s")}</p>`);
      else _push(`<!---->`);
      if (!unref(open) && !unref(sent)) _push(ssrRenderComponent(_component_UiButton, { onClick: ($event) => open.value = true }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`Write a review`);
          else return [createTextVNode("Write a review")];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      _push(`</div>`);
      if (unref(open) && !unref(sent)) {
        _push(`<form class="reviews__form" data-v-b48a1f3f><fieldset class="rating" data-v-b48a1f3f><legend class="field-label" data-v-b48a1f3f>Rating</legend><!--[-->`);
        ssrRenderList$2(5, (n) => {
          _push(`<label class="rating__opt" data-v-b48a1f3f><input${ssrIncludeBooleanAttr(ssrLooseEqual(unref(form).rating, n)) ? " checked" : ""} type="radio" name="rating"${ssrRenderAttr("value", n)} data-v-b48a1f3f><span data-v-b48a1f3f>${ssrInterpolate(n)}\u2605</span></label>`);
        });
        _push(`<!--]--></fieldset><div class="form-grid" data-v-b48a1f3f>`);
        _push(ssrRenderComponent(_component_UiInput, {
          modelValue: unref(form).authorName,
          "onUpdate:modelValue": ($event) => unref(form).authorName = $event,
          label: "Your name",
          required: ""
        }, null, _parent));
        _push(ssrRenderComponent(_component_UiInput, {
          modelValue: unref(form).title,
          "onUpdate:modelValue": ($event) => unref(form).title = $event,
          label: "Headline"
        }, null, _parent));
        _push(`</div>`);
        _push(ssrRenderComponent(_component_UiTextarea, {
          modelValue: unref(form).body,
          "onUpdate:modelValue": ($event) => unref(form).body = $event,
          label: "Review",
          rows: 4
        }, null, _parent));
        if (unref(error)) _push(`<p class="text-danger" role="alert" data-v-b48a1f3f>${ssrInterpolate(unref(error))}</p>`);
        else _push(`<!---->`);
        _push(`<div class="row" data-v-b48a1f3f>`);
        _push(ssrRenderComponent(_component_UiButton, {
          type: "submit",
          variant: "primary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Submit review`);
            else return [createTextVNode("Submit review")];
          }),
          _: 1
        }, _parent));
        _push(ssrRenderComponent(_component_UiButton, { onClick: ($event) => open.value = false }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Cancel`);
            else return [createTextVNode("Cancel")];
          }),
          _: 1
        }, _parent));
        _push(`</div></form>`);
      } else _push(`<!---->`);
      if (unref(sent)) _push(`<p class="muted" role="status" data-v-b48a1f3f>Thanks! Your review will appear once it&#39;s been checked.</p>`);
      else _push(`<!---->`);
      if (unref(data).data.length) {
        _push(`<ul class="reviews__list" data-v-b48a1f3f><!--[-->`);
        ssrRenderList$2(unref(data).data, (r) => {
          _push(`<li data-v-b48a1f3f><p data-v-b48a1f3f><span class="stars"${ssrRenderAttr("aria-label", `${r.rating} out of 5`)} data-v-b48a1f3f>${ssrInterpolate(stars(r.rating))}</span> <strong data-v-b48a1f3f>${ssrInterpolate(r.title)}</strong></p>`);
          if (r.body) _push(`<p class="ink-2" data-v-b48a1f3f>${ssrInterpolate(r.body)}</p>`);
          else _push(`<!---->`);
          _push(`<p class="meta" data-v-b48a1f3f>${ssrInterpolate(r.authorName)} \xB7 ${ssrInterpolate(new Date(r.createdAt).toLocaleDateString("en-GB", {
            month: "long",
            year: "numeric"
          }))}</p></li>`);
        });
        _push(`<!--]--></ul>`);
      } else if (!unref(open)) _push(`<p class="muted" data-v-b48a1f3f>No reviews yet.</p>`);
      else _push(`<!---->`);
      _push(`</section>`);
    };
  }
});
var _sfc_setup$1 = Reviews_vue_vue_type_script_setup_true_lang_default.setup;
Reviews_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/Reviews.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Reviews_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Reviews_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b48a1f3f"]]), { __name: "StoreReviews" });
var _handle__vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "[handle]",
  __ssrInlineRender: true,
  async setup(__props) {
    var _a, _b;
    let __temp, __restore;
    const route = useRoute();
    const handle = computed(() => String(route.params.handle));
    const { regionQuery } = useRegion();
    const cartStore = useCartStore();
    const config = useRuntimeConfig();
    const { data, error } = ([__temp, __restore] = withAsyncContext(() => useStoreFetch(() => `/api/store/products/${handle.value}`, {
      key: `product-${handle.value}`,
      query: computed(() => ({ regionId: regionQuery.value }))
    }, "$83Rr7yX87X")), __temp = await __temp, __restore(), __temp);
    if (((_a = error.value) == null ? void 0 : _a.statusCode) === 404 || !data.value && error.value) throw createError({
      statusCode: 404,
      statusMessage: "Product not found",
      fatal: true
    });
    const product = computed(() => data.value.product);
    const selected = reactive({});
    function selectVariant(v) {
      if (v) Object.assign(selected, v.options);
    }
    selectVariant((_b = product.value.variants.find((v) => v.inStock)) != null ? _b : product.value.variants[0]);
    const variant = computed(() => product.value.variants.find((v) => product.value.options.every((o) => v.options[o.title] === selected[o.title])));
    function valueState(title, value) {
      const matches = product.value.variants.filter((v) => v.options[title] === value && product.value.options.every((o) => o.title === title || v.options[o.title] === selected[o.title]));
      if (!matches.length) return "none";
      return matches.some((v) => v.inStock) ? "available" : "sold_out";
    }
    const quantity = ref(1);
    const adding = ref(false);
    const addError = ref("");
    async function addToCart() {
      if (!variant.value) return;
      adding.value = true;
      addError.value = "";
      try {
        await cartStore.add(variant.value.id, quantity.value, regionQuery.value);
        quantity.value = 1;
      } catch (err) {
        addError.value = apiErrorMessage(err, "Could not add to cart");
      } finally {
        adding.value = false;
      }
    }
    const activeImage = ref(0);
    const wishlist = useWishlistStore();
    const saved = computed(() => wishlist.ready && wishlist.has(product.value.handle));
    const savePercent = computed(() => {
      var _a2;
      const p = (_a2 = variant.value) == null ? void 0 : _a2.price;
      if (!(p == null ? void 0 : p.originalAmount) || p.originalAmount <= p.amount) return 0;
      return Math.round((p.originalAmount - p.amount) / p.originalAmount * 100);
    });
    const department = computed(() => product.value.categories.map((c) => departmentForCategory(c.handle)).find(Boolean));
    const stockText = computed(() => {
      const v = variant.value;
      if (!v) return "Choose your options";
      if (!v.inStock) return "Sold out";
      if (v.lowStock) return `Only ${v.lowStock} left`;
      if (v.allowBackorder) return "Available to order";
      return "In stock, ships from Tema in 1\u20132 days";
    });
    const details = computed(() => {
      var _a2;
      return [
        product.value.material && {
          label: "Material",
          value: product.value.material
        },
        product.value.originCountry && {
          label: "Made in",
          value: countryName(product.value.originCountry)
        },
        product.value.weight && {
          label: "Weight",
          value: `${product.value.weight} g`
        },
        ((_a2 = variant.value) == null ? void 0 : _a2.sku) && {
          label: "SKU",
          value: variant.value.sku,
          mono: true
        }
      ].filter(Boolean);
    });
    const siteUrl = config.public.storeUrl;
    useSeoMeta({
      title: () => product.value.seoTitle || `${product.value.title} \xB7 Parwani`,
      description: () => product.value.seoDescription || product.value.subtitle || void 0,
      ogTitle: () => product.value.title,
      ogImage: () => {
        var _a2;
        return ((_a2 = product.value.thumbnail) == null ? void 0 : _a2.startsWith("http")) ? product.value.thumbnail : void 0;
      },
      ogType: "website"
    });
    const heroImage = computed(() => {
      var _a2, _b2, _c;
      return (_c = (_b2 = (_a2 = product.value.images[0]) == null ? void 0 : _a2.url) != null ? _b2 : product.value.thumbnail) != null ? _c : null;
    });
    useHead({
      link: [{
        rel: "canonical",
        href: () => `${siteUrl}/products/${product.value.handle}`
      }, ...heroImage.value ? [{
        rel: "preload",
        as: "image",
        href: heroImage.value,
        fetchpriority: "high",
        tagPriority: "critical"
      }] : []],
      script: [{
        type: "application/ld+json",
        innerHTML: () => {
          var _a2, _b2, _c, _d;
          return JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.value.title,
            description: (_b2 = (_a2 = product.value.description) != null ? _a2 : product.value.subtitle) != null ? _b2 : void 0,
            image: product.value.images.filter((i) => i.url.startsWith("http")).map((i) => i.url),
            sku: (_d = (_c = variant.value) == null ? void 0 : _c.sku) != null ? _d : void 0,
            brand: {
              "@type": "Brand",
              name: "Parwani"
            },
            offers: product.value.variants.filter((v) => v.price).map((v) => {
              var _a3;
              return {
                "@type": "Offer",
                sku: (_a3 = v.sku) != null ? _a3 : void 0,
                price: fromMinor(v.price.amount, v.price.currencyCode),
                priceCurrency: v.price.currencyCode,
                availability: v.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
                url: `${siteUrl}/products/${product.value.handle}`
              };
            })
          });
        }
      }, {
        type: "application/ld+json",
        innerHTML: () => JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Shop",
              item: `${siteUrl}/shop`
            },
            ...product.value.collection ? [{
              "@type": "ListItem",
              position: 2,
              name: product.value.collection.title,
              item: `${siteUrl}/collections/${product.value.collection.handle}`
            }] : [],
            {
              "@type": "ListItem",
              position: product.value.collection ? 3 : 2,
              name: product.value.title
            }
          ]
        })
      }]
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a2, _b2, _c, _d, _e, _f, _g, _h, _i, _j;
      const _component_NuxtLink = NuxtLink;
      const _component_StoreImage = Image_default;
      const _component_StoreDeptMark = DeptMark_default;
      const _component_StorePrice = Price_default;
      const _component_StoreQuantityStepper = QuantityStepper_default;
      const _component_UiButton = Button_default;
      const _component_StoreReviews = Reviews_default;
      const _component_StoreProductGrid = ProductGrid_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "pdp" }, _attrs))} data-v-51d8769f><nav aria-label="Breadcrumb" class="crumbs" data-v-51d8769f><ol data-v-51d8769f><li data-v-51d8769f>`);
      _push(ssrRenderComponent(_component_NuxtLink, { to: "/shop" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`Shop`);
          else return [createTextVNode("Shop")];
        }),
        _: 1
      }, _parent));
      _push(`</li>`);
      if (unref(product).collection) {
        _push(`<li data-v-51d8769f>`);
        _push(ssrRenderComponent(_component_NuxtLink, { to: `/collections/${unref(product).collection.handle}` }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`${ssrInterpolate(unref(product).collection.title)}`);
            else return [createTextVNode(toDisplayString(unref(product).collection.title), 1)];
          }),
          _: 1
        }, _parent));
        _push(`</li>`);
      } else _push(`<!---->`);
      _push(`<li data-v-51d8769f><span aria-current="page" data-v-51d8769f>${ssrInterpolate(unref(product).title)}</span></li></ol></nav><div class="pdp__grid" data-v-51d8769f><section class="gallery" aria-label="Product images" data-v-51d8769f>`);
      _push(ssrRenderComponent(_component_StoreImage, {
        src: (_b2 = (_a2 = unref(product).images[unref(activeImage)]) == null ? void 0 : _a2.url) != null ? _b2 : unref(product).thumbnail,
        alt: (_d = (_c = unref(product).images[unref(activeImage)]) == null ? void 0 : _c.alt) != null ? _d : unref(product).title,
        seed: unref(product).handle,
        sizes: "(max-width: 860px) 100vw, 50vw",
        eager: ""
      }, null, _parent));
      if (unref(product).images.length > 1) {
        _push(`<ul class="gallery__thumbs" data-v-51d8769f><!--[-->`);
        ssrRenderList$2(unref(product).images, (img, i) => {
          var _a3;
          _push(`<li data-v-51d8769f><button type="button" class="thumb"${ssrRenderAttr("aria-pressed", i === unref(activeImage))}${ssrRenderAttr("aria-label", `Show image ${i + 1}`)} data-v-51d8769f>`);
          _push(ssrRenderComponent(_component_StoreImage, {
            src: img.url,
            alt: (_a3 = img.alt) != null ? _a3 : "",
            seed: unref(product).handle,
            ratio: "1",
            sizes: "80px"
          }, null, _parent));
          _push(`</button></li>`);
        });
        _push(`<!--]--></ul>`);
      } else _push(`<!---->`);
      _push(`</section><section class="info" data-v-51d8769f><div class="info__head" data-v-51d8769f>`);
      if (unref(department)) _push(ssrRenderComponent(_component_NuxtLink, {
        to: unref(department).to,
        class: ["pdp-dept", `pdp-dept--${unref(department).handle}`]
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_StoreDeptMark, {
              department: unref(department),
              size: 20
            }, null, _parent2, _scopeId));
            _push2(` ${ssrInterpolate(unref(department).name)}`);
          } else return [createVNode(_component_StoreDeptMark, {
            department: unref(department),
            size: 20
          }, null, 8, ["department"]), createTextVNode(" " + toDisplayString(unref(department).name), 1)];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      if (unref(product).collection) _push(`<p class="eyebrow" data-v-51d8769f>${ssrInterpolate(unref(product).collection.title)}</p>`);
      else _push(`<!---->`);
      _push(`<h1 class="section-heading pdp-title" data-v-51d8769f>${ssrInterpolate(unref(product).title)}</h1>`);
      if (unref(product).subtitle) _push(`<p class="muted" data-v-51d8769f>${ssrInterpolate(unref(product).subtitle)}</p>`);
      else _push(`<!---->`);
      _push(`<p class="${ssrRenderClass([{ "pdp-price--deal": unref(savePercent) }, "lead pdp-price"])}" data-v-51d8769f>`);
      _push(ssrRenderComponent(_component_StorePrice, { price: (_f = (_e = unref(variant)) == null ? void 0 : _e.price) != null ? _f : null }, null, _parent));
      if (unref(savePercent)) _push(`<span class="pdp-save" data-v-51d8769f>Save ${ssrInterpolate(unref(savePercent))}%</span>`);
      else _push(`<!---->`);
      _push(`</p></div><!--[-->`);
      ssrRenderList$2(unref(product).options, (o) => {
        _push(`<fieldset class="opt" data-v-51d8769f><legend class="field-label" data-v-51d8769f>${ssrInterpolate(o.title)}<span class="muted" data-v-51d8769f> \xB7 ${ssrInterpolate(unref(selected)[o.title])}</span></legend><div class="pills" role="radiogroup"${ssrRenderAttr("aria-label", o.title)} data-v-51d8769f><!--[-->`);
        ssrRenderList$2(o.values, (v) => {
          _push(`<button type="button" role="radio" class="${ssrRenderClass([{
            "is-selected": unref(selected)[o.title] === v,
            "is-soldout": valueState(o.title, v) === "sold_out"
          }, "pill"])}"${ssrRenderAttr("aria-checked", unref(selected)[o.title] === v)}${ssrIncludeBooleanAttr(valueState(o.title, v) === "none") ? " disabled" : ""} data-v-51d8769f>${ssrInterpolate(v)}</button>`);
        });
        _push(`<!--]--></div></fieldset>`);
      });
      _push(`<!--]--><p class="${ssrRenderClass([{
        "text-danger": unref(variant) && !unref(variant).inStock,
        "text-warn": (_g = unref(variant)) == null ? void 0 : _g.lowStock
      }, "stock"])}" data-v-51d8769f><span class="stock__dot" aria-hidden="true" data-v-51d8769f></span>${ssrInterpolate(unref(stockText))}</p><div class="buy" data-v-51d8769f>`);
      _push(ssrRenderComponent(_component_StoreQuantityStepper, {
        modelValue: unref(quantity),
        "onUpdate:modelValue": ($event) => isRef(quantity) ? quantity.value = $event : null,
        label: "quantity",
        max: (_i = (_h = unref(variant)) == null ? void 0 : _h.lowStock) != null ? _i : 20,
        disabled: !((_j = unref(variant)) == null ? void 0 : _j.inStock)
      }, null, _parent));
      _push(ssrRenderComponent(_component_UiButton, {
        variant: "primary",
        class: "buy__btn",
        loading: unref(adding),
        disabled: !unref(variant) || !unref(variant).inStock || !unref(variant).price,
        onClick: addToCart
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`${ssrInterpolate(!unref(variant) ? "Unavailable" : !unref(variant).inStock ? "Sold out" : "Add to cart")}`);
          else return [createTextVNode(toDisplayString(!unref(variant) ? "Unavailable" : !unref(variant).inStock ? "Sold out" : "Add to cart"), 1)];
        }),
        _: 1
      }, _parent));
      _push(`<button type="button" class="${ssrRenderClass([{ "is-saved": unref(saved) }, "wish-btn"])}"${ssrRenderAttr("aria-pressed", unref(saved))}${ssrRenderAttr("aria-label", unref(saved) ? "Remove from wishlist" : "Save to wishlist")} data-v-51d8769f>`);
      _push(ssrRenderComponent(unref(Heart), {
        size: 18,
        "stroke-width": 1.8,
        "aria-hidden": "true"
      }, null, _parent));
      _push(`</button></div>`);
      if (unref(addError)) _push(`<p class="text-danger" role="alert" data-v-51d8769f>${ssrInterpolate(unref(addError))}</p>`);
      else _push(`<!---->`);
      _push(`<div class="accordions" data-v-51d8769f><details open data-v-51d8769f><summary data-v-51d8769f>Description</summary><p class="prose" data-v-51d8769f>${ssrInterpolate(unref(product).description)}</p></details>`);
      if (unref(details).length) {
        _push(`<details data-v-51d8769f><summary data-v-51d8769f>Details</summary><dl class="dl" data-v-51d8769f><!--[-->`);
        ssrRenderList$2(unref(details), (d) => {
          _push(`<!--[--><dt data-v-51d8769f>${ssrInterpolate(d.label)}</dt><dd class="${ssrRenderClass({ mono: d.mono })}" data-v-51d8769f>${ssrInterpolate(d.value)}</dd><!--]-->`);
        });
        _push(`<!--]--></dl></details>`);
      } else _push(`<!---->`);
      _push(`<details data-v-51d8769f><summary data-v-51d8769f>${ssrInterpolate(unref(product).isGiftcard ? "Delivery" : "Delivery & returns")}</summary>`);
      if (unref(product).isGiftcard) _push(`<p class="prose" data-v-51d8769f>Gift cards are emailed within minutes of payment and never expire.</p>`);
      else _push(`<p class="prose" data-v-51d8769f>Standard delivery in Ghana takes 2\u20134 working days; express delivery in Accra and Tema arrives same or next day. International orders ship in 7\u201312 working days. Large appliances are delivered by van to the room of your choice. Return unused items in their original packaging within 14 days; appliances and electronics carry the manufacturer&#39;s warranty.</p>`);
      _push(`</details></div></section></div>`);
      _push(ssrRenderComponent(_component_StoreReviews, { handle: unref(product).handle }, null, _parent));
      if (unref(product).related.length) {
        _push(`<section class="related" aria-labelledby="related-title" data-v-51d8769f><h2 id="related-title" class="section-heading" data-v-51d8769f>You may also like</h2>`);
        _push(ssrRenderComponent(_component_StoreProductGrid, { products: unref(product).related }, null, _parent));
        _push(`</section>`);
      } else _push(`<!---->`);
      _push(`</div>`);
    };
  }
});
var _sfc_setup = _handle__vue_vue_type_script_setup_true_lang_default.setup;
_handle__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/products/[handle].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _handle__default = /* @__PURE__ */ _plugin_vue_export_helper_default(_handle__vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-51d8769f"]]);

export { _handle__default as default };
//# sourceMappingURL=_handle_-CNCrkX7Q.mjs.map
