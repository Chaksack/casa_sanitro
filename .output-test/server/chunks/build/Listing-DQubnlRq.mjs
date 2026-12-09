import { _ as _plugin_vue_export_helper_default, a as useRoute, g as useRouter, N as NuxtLink, s as ssrRenderList$2, B as Button_default } from '../virtual/entry.mjs';
import { I as Input_default } from './Input-7YGn3pe3.mjs';
import { P as ProductGrid_default } from './ProductGrid-BbyAU8EA.mjs';
import { u as useRegion } from './quick-add-EAizOBhm.mjs';
import { u as useStoreFetch } from './Image-BhDJ_NnQ.mjs';
import { defineComponent, computed, withAsyncContext, ref, mergeProps, withCtx, createTextVNode, toDisplayString, unref, isRef, useModel, mergeModels, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrRenderSlot, ssrIncludeBooleanAttr, ssrLooseContain } from 'vue/server-renderer';
import { ap as fromMinor, bw as formatMoney } from '../nitro/nitro.mjs';

var Checkbox_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Checkbox",
  __ssrInlineRender: true,
  props: /* @__PURE__ */ mergeModels({
    label: {},
    hint: {},
    disabled: { type: Boolean }
  }, {
    "modelValue": { type: Boolean },
    "modelModifiers": {}
  }),
  emits: ["update:modelValue"],
  setup(__props) {
    const model = useModel(__props, "modelValue");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<label${ssrRenderAttrs(mergeProps({ class: ["ui-check", { "is-disabled": __props.disabled }] }, _attrs))} data-v-4effc4fa><input${ssrIncludeBooleanAttr(Array.isArray(model.value) ? ssrLooseContain(model.value, null) : model.value) ? " checked" : ""} type="checkbox"${ssrIncludeBooleanAttr(__props.disabled) ? " disabled" : ""} data-v-4effc4fa><span class="ui-check__box" aria-hidden="true" data-v-4effc4fa>`);
      if (model.value) _push(`<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" data-v-4effc4fa><path d="M20 6 9 17l-5-5" data-v-4effc4fa></path></svg>`);
      else _push(`<!---->`);
      _push(`</span><span class="ui-check__text" data-v-4effc4fa>${ssrInterpolate(__props.label)} `);
      if (__props.hint) _push(`<span class="meta" data-v-4effc4fa>${ssrInterpolate(__props.hint)}</span>`);
      else _push(`<!---->`);
      _push(`</span></label>`);
    };
  }
});
var _sfc_setup$1 = Checkbox_vue_vue_type_script_setup_true_lang_default.setup;
Checkbox_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/Checkbox.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Checkbox_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Checkbox_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-4effc4fa"]]), { __name: "UiCheckbox" });
var LIMIT = 24;
var Listing_vue_vue_type_script_setup_true_lang_default = /* @__PURE__ */ defineComponent({
  __name: "Listing",
  __ssrInlineRender: true,
  props: {
    collection: {},
    category: {},
    title: {},
    description: {},
    crumbs: {},
    logo: {}
  },
  async setup(__props) {
    let __temp, __restore;
    const props = __props;
    const route = useRoute();
    const router = useRouter();
    const { regionQuery, region } = useRegion();
    const q = computed(() => route.query);
    const str = (v) => typeof v === "string" && v ? v : void 0;
    const selectedOptions = computed(() => {
      var _a;
      return ((_a = str(q.value.options)) != null ? _a : "").split(",").filter(Boolean);
    });
    const query = computed(() => {
      var _a, _b;
      return {
        limit: LIMIT,
        offset: Number((_a = q.value.offset) != null ? _a : 0) || 0,
        order: (_b = str(q.value.sort)) != null ? _b : "newest",
        q: str(q.value.q),
        collection: props.collection,
        category: props.category,
        options: selectedOptions.value.join(",") || void 0,
        minPrice: str(q.value.min),
        maxPrice: str(q.value.max),
        inStock: str(q.value.inStock),
        regionId: regionQuery.value
      };
    });
    const { data, pending } = ([__temp, __restore] = withAsyncContext(() => {
      var _a, _b;
      return useStoreFetch("/api/store/products", {
        query,
        key: `listing-${(_a = props.collection) != null ? _a : ""}-${(_b = props.category) != null ? _b : ""}`,
        default: () => ({
          data: [],
          count: 0,
          limit: LIMIT,
          offset: 0,
          facets: {
            options: {},
            price: {
              min: null,
              max: null,
              currencyCode: "GHS"
            }
          }
        })
      }, "$OY5oA3WeD0");
    }), __temp = await __temp, __restore(), __temp);
    function setQuery(patch) {
      const next = {};
      for (const [k, v] of Object.entries({
        ...route.query,
        ...patch,
        offset: patch.offset
      })) if (typeof v === "string" && v) next[k] = v;
      router.push({ query: next });
    }
    function toggleOption(value, on) {
      const set = new Set(selectedOptions.value);
      if (on) set.add(value);
      else set.delete(value);
      setQuery({ options: [...set].join(",") || void 0 });
    }
    const currency = computed(() => {
      var _a;
      return data.value.facets.price.currencyCode || ((_a = region.value) == null ? void 0 : _a.currencyCode) || "GHS";
    });
    const priceMin = ref(str(q.value.min) ? fromMinor(Number(q.value.min), currency.value) : "");
    const priceMax = ref(str(q.value.max) ? fromMinor(Number(q.value.max), currency.value) : "");
    function clearFilters() {
      priceMin.value = "";
      priceMax.value = "";
      setQuery({
        options: void 0,
        min: void 0,
        max: void 0,
        inStock: void 0
      });
    }
    const hasFilters = computed(() => Boolean(selectedOptions.value.length || q.value.min || q.value.max || q.value.inStock));
    const filtersOpen = ref(false);
    const sortOptions = [
      {
        value: "newest",
        label: "Newest"
      },
      {
        value: "price_asc",
        label: "Price: low to high"
      },
      {
        value: "price_desc",
        label: "Price: high to low"
      },
      {
        value: "title",
        label: "Name"
      }
    ];
    const offset = computed(() => {
      var _a;
      return Number((_a = q.value.offset) != null ? _a : 0) || 0;
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_NuxtLink = NuxtLink;
      const _component_UiCheckbox = Checkbox_default;
      const _component_UiInput = Input_default;
      const _component_UiButton = Button_default;
      const _component_StoreProductGrid = ProductGrid_default;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "listing" }, _attrs))} data-v-9ad0822e>`);
      if ((_a = __props.crumbs) == null ? void 0 : _a.length) {
        _push(`<nav aria-label="Breadcrumb" class="crumbs" data-v-9ad0822e><ol data-v-9ad0822e><li data-v-9ad0822e>`);
        _push(ssrRenderComponent(_component_NuxtLink, { to: "/" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Home`);
            else return [createTextVNode("Home")];
          }),
          _: 1
        }, _parent));
        _push(`</li><!--[-->`);
        ssrRenderList$2(__props.crumbs, (c) => {
          _push(`<li data-v-9ad0822e>`);
          if (c.to) _push(ssrRenderComponent(_component_NuxtLink, { to: c.to }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) _push2(`${ssrInterpolate(c.label)}`);
              else return [createTextVNode(toDisplayString(c.label), 1)];
            }),
            _: 2
          }, _parent));
          else _push(`<span aria-current="page" data-v-9ad0822e>${ssrInterpolate(c.label)}</span>`);
          _push(`</li>`);
        });
        _push(`<!--]--></ol></nav>`);
      } else _push(`<!---->`);
      _push(`<header class="listing__head" data-v-9ad0822e><h1 class="${ssrRenderClass([{ "listing__title--logo": __props.logo }, "section-heading"])}" data-v-9ad0822e>`);
      if (__props.logo) _push(`<img${ssrRenderAttr("src", __props.logo.src)}${ssrRenderAttr("alt", __props.title)}${ssrRenderAttr("width", __props.logo.width)}${ssrRenderAttr("height", __props.logo.height)} class="listing__logo" fetchpriority="high" data-v-9ad0822e>`);
      else _push(`<!--[-->${ssrInterpolate(__props.title)}<!--]-->`);
      _push(`</h1>`);
      if (__props.description) _push(`<p class="lead heading-second" data-v-9ad0822e>${ssrInterpolate(__props.description)}</p>`);
      else _push(`<!---->`);
      ssrRenderSlot(_ctx.$slots, "intro", {}, null, _push, _parent);
      _push(`</header><div class="listing__bar" data-v-9ad0822e><button type="button" class="filters-toggle"${ssrRenderAttr("aria-expanded", unref(filtersOpen))} aria-controls="filters" data-v-9ad0822e>Filters${ssrInterpolate(unref(hasFilters) ? " \xB7 on" : "")}</button><span class="meta num" data-v-9ad0822e>${ssrInterpolate(unref(data).count)} ${ssrInterpolate(unref(data).count === 1 ? "product" : "products")}</span><label class="sort" data-v-9ad0822e><span class="meta" data-v-9ad0822e>Sort</span><select${ssrRenderAttr("value", unref(query).order)} data-v-9ad0822e><!--[-->`);
      ssrRenderList$2(sortOptions, (s) => {
        _push(`<option${ssrRenderAttr("value", s.value)} data-v-9ad0822e>${ssrInterpolate(s.label)}</option>`);
      });
      _push(`<!--]--></select></label></div><div class="listing__body" data-v-9ad0822e><aside id="filters" class="${ssrRenderClass([{ "is-open": unref(filtersOpen) }, "filters"])}" aria-label="Filters" data-v-9ad0822e><section class="filter" data-v-9ad0822e><h2 class="eyebrow" data-v-9ad0822e>Availability</h2>`);
      _push(ssrRenderComponent(_component_UiCheckbox, {
        "model-value": Boolean(unref(q).inStock),
        label: "In stock only",
        "onUpdate:modelValue": ($event) => setQuery({ inStock: $event ? "1" : void 0 })
      }, null, _parent));
      _push(`</section><section class="filter" data-v-9ad0822e><h2 class="eyebrow" data-v-9ad0822e>Price (${ssrInterpolate(unref(currency))})</h2><form class="price-form" data-v-9ad0822e>`);
      _push(ssrRenderComponent(_component_UiInput, {
        modelValue: unref(priceMin),
        "onUpdate:modelValue": ($event) => isRef(priceMin) ? priceMin.value = $event : null,
        label: "Minimum price",
        "hide-label": "",
        inputmode: "decimal",
        placeholder: unref(data).facets.price.min != null ? unref(fromMinor)(unref(data).facets.price.min, unref(currency)) : "Min"
      }, null, _parent));
      _push(`<span class="muted" data-v-9ad0822e>\u2013</span>`);
      _push(ssrRenderComponent(_component_UiInput, {
        modelValue: unref(priceMax),
        "onUpdate:modelValue": ($event) => isRef(priceMax) ? priceMax.value = $event : null,
        label: "Maximum price",
        "hide-label": "",
        inputmode: "decimal",
        placeholder: unref(data).facets.price.max != null ? unref(fromMinor)(unref(data).facets.price.max, unref(currency)) : "Max"
      }, null, _parent));
      _push(ssrRenderComponent(_component_UiButton, {
        type: "submit",
        size: "sm"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`Apply`);
          else return [createTextVNode("Apply")];
        }),
        _: 1
      }, _parent));
      _push(`</form>`);
      if (unref(data).facets.price.min != null) _push(`<p class="meta" data-v-9ad0822e>From ${ssrInterpolate(unref(formatMoney)(unref(data).facets.price.min, unref(currency)))} to ${ssrInterpolate(unref(formatMoney)((_b = unref(data).facets.price.max) != null ? _b : 0, unref(currency)))}</p>`);
      else _push(`<!---->`);
      _push(`</section><!--[-->`);
      ssrRenderList$2(unref(data).facets.options, (values, optionTitle) => {
        _push(`<section class="filter" data-v-9ad0822e><h2 class="eyebrow" data-v-9ad0822e>${ssrInterpolate(optionTitle)}</h2><div class="option-list" data-v-9ad0822e><!--[-->`);
        ssrRenderList$2(values, (v) => {
          _push(ssrRenderComponent(_component_UiCheckbox, {
            key: v,
            "model-value": unref(selectedOptions).includes(v),
            label: v,
            "onUpdate:modelValue": ($event) => toggleOption(v, Boolean($event))
          }, null, _parent));
        });
        _push(`<!--]--></div></section>`);
      });
      _push(`<!--]-->`);
      if (unref(hasFilters)) _push(ssrRenderComponent(_component_UiButton, {
        variant: "ghost",
        size: "sm",
        onClick: clearFilters
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) _push2(`Clear filters`);
          else return [createTextVNode("Clear filters")];
        }),
        _: 1
      }, _parent));
      else _push(`<!---->`);
      _push(`</aside><div class="results" data-v-9ad0822e>`);
      if (unref(data).data.length) _push(ssrRenderComponent(_component_StoreProductGrid, {
        products: unref(data).data,
        columns: 3,
        "eager-count": 3
      }, null, _parent));
      else if (!unref(pending)) {
        _push(`<div class="empty" data-v-9ad0822e><p data-v-9ad0822e>No products match.</p>`);
        if (unref(hasFilters)) _push(ssrRenderComponent(_component_UiButton, { onClick: clearFilters }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Clear filters`);
            else return [createTextVNode("Clear filters")];
          }),
          _: 1
        }, _parent));
        else _push(`<!---->`);
        _push(`</div>`);
      } else _push(`<!---->`);
      if (unref(data).count > LIMIT) {
        _push(`<nav class="pager" aria-label="Pagination" data-v-9ad0822e>`);
        _push(ssrRenderComponent(_component_UiButton, {
          size: "sm",
          disabled: unref(offset) === 0,
          onClick: ($event) => setQuery({ offset: unref(offset) - LIMIT > 0 ? String(unref(offset) - LIMIT) : void 0 })
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Previous`);
            else return [createTextVNode("Previous")];
          }),
          _: 1
        }, _parent));
        _push(`<span class="meta num" data-v-9ad0822e>Page ${ssrInterpolate(Math.floor(unref(offset) / LIMIT) + 1)} of ${ssrInterpolate(Math.ceil(unref(data).count / LIMIT))}</span>`);
        _push(ssrRenderComponent(_component_UiButton, {
          size: "sm",
          disabled: unref(offset) + LIMIT >= unref(data).count,
          onClick: ($event) => setQuery({ offset: String(unref(offset) + LIMIT) })
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) _push2(`Next`);
            else return [createTextVNode("Next")];
          }),
          _: 1
        }, _parent));
        _push(`</nav>`);
      } else _push(`<!---->`);
      _push(`</div></div></div>`);
    };
  }
});
var _sfc_setup = Listing_vue_vue_type_script_setup_true_lang_default.setup;
Listing_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/Listing.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Listing_default = /* @__PURE__ */ Object.assign(_plugin_vue_export_helper_default(Listing_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-9ad0822e"]]), { __name: "StoreListing" });

export { Listing_default as L };
//# sourceMappingURL=Listing-DQubnlRq.mjs.map
