import { t as useState } from "./state-DJipatNP.js";
import { n as _plugin_vue_export_helper_default, r as useCookie } from "../server.mjs";
import { n as storeFetch, r as useStoreFetch } from "./Image-BhDJ_NnQ.js";
import { n as apiErrorMessage, t as useCartStore } from "./cart-6j_NexQh.js";
import { computed, defineComponent, mergeProps, ref, unref, useSSRContext } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderClass } from "vue/server-renderer";
import { defineStore } from "pinia";
import { formatMoney } from "/Users/andrewchakdahah/Documents/Syentia_Workspace/casa_sanitro/shared//utils/money";
// app/composables/useRegion.ts
/**
* The shopper's region. Catalog pages are cached (ISR) for everyone, so the server always renders
* the store's default region; the browser switches to the saved region after hydration
* (plugins/region.client.ts) and refetches prices.
*/
function useRegion() {
	const cookie = useCookie("kola_region", {
		sameSite: "lax",
		maxAge: 31536e3
	});
	const selectedId = useState("region-id", () => null);
	const { data } = useStoreFetch("/api/store/regions", {
		key: "store-regions",
		default: () => ({
			defaultRegionId: null,
			data: []
		})
	}, "$IGin30pACT");
	const regions = computed(() => data.value?.data ?? []);
	const region = computed(() => regions.value.find((r) => r.id === selectedId.value) ?? regions.value.find((r) => r.id === data.value?.defaultRegionId) ?? regions.value[0] ?? null);
	/** Region id to send to the API: undefined means "store default" (keeps SSR output cacheable). */
	const regionQuery = computed(() => selectedId.value && selectedId.value !== data.value?.defaultRegionId ? selectedId.value : void 0);
	function setRegion(id) {
		cookie.value = id;
		selectedId.value = id;
	}
	return {
		regions,
		region,
		regionQuery,
		setRegion,
		savedRegionId: cookie,
		selectedId
	};
}
// app/stores/wishlist.ts
var STORAGE_KEY = "parwani_wishlist";
/**
* Saved products, kept in this browser's localStorage by product handle (there's no wishlist table
* on the server yet). Prices and stock are always fetched fresh when the wishlist page opens.
*/
var useWishlistStore = defineStore("wishlist", () => {
	const handles = ref([]);
	const ready = ref(false);
	const count = computed(() => handles.value.length);
	const has = (handle) => handles.value.includes(handle);
	function hydrate() {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			const parsed = raw ? JSON.parse(raw) : [];
			handles.value = Array.isArray(parsed) ? parsed.filter((h) => typeof h === "string") : [];
		} catch {
			handles.value = [];
		}
		ready.value = true;
	}
	function persist() {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(handles.value));
		} catch {}
	}
	function toggle(handle) {
		handles.value = has(handle) ? handles.value.filter((h) => h !== handle) : [handle, ...handles.value];
		persist();
	}
	function remove(handle) {
		handles.value = handles.value.filter((h) => h !== handle);
		persist();
	}
	function clear() {
		handles.value = [];
		persist();
	}
	return {
		handles,
		ready,
		count,
		has,
		hydrate,
		toggle,
		remove,
		clear
	};
});
// app/components/store/Price.vue?vue&type=script&setup=true&lang.ts
var Price_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Price",
	__ssrInlineRender: true,
	props: {
		price: {},
		from: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			if (__props.price) {
				_push(`<span${ssrRenderAttrs(mergeProps({ class: "price num" }, _attrs))} data-v-b8b1a6b4>`);
				if (__props.from) _push(`<span class="price__from" data-v-b8b1a6b4>From </span>`);
				else _push(`<!---->`);
				_push(`<span class="${ssrRenderClass({ "price__sale": __props.price.originalAmount && __props.price.originalAmount > __props.price.amount })}" data-v-b8b1a6b4>${ssrInterpolate(unref(formatMoney)(__props.price.amount, __props.price.currencyCode))}</span>`);
				if (__props.price.originalAmount && __props.price.originalAmount > __props.price.amount) _push(`<s class="price__was" data-v-b8b1a6b4>${ssrInterpolate(unref(formatMoney)(__props.price.originalAmount, __props.price.currencyCode))}</s>`);
				else _push(`<!---->`);
				_push(`</span>`);
			} else _push(`<span${ssrRenderAttrs(mergeProps({ class: "price muted" }, _attrs))} data-v-b8b1a6b4>Unavailable</span>`);
		};
	}
});
// app/components/store/Price.vue
var _sfc_setup = Price_vue_vue_type_script_setup_true_lang_default.setup;
Price_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/store/Price.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Price_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(Price_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-b8b1a6b4"]]), { __name: "StorePrice" });
// app/stores/quick-add.ts
/**
* "Add to cart" from a product card. A product with a single variant goes straight into the cart;
* one with options opens a small dialog to choose them, so we never add a variant the shopper
* didn't pick.
*/
var useQuickAddStore = defineStore("quick-add", () => {
	const cartStore = useCartStore();
	const product = ref(null);
	const open = ref(false);
	const loadingHandle = ref(null);
	const error = ref("");
	async function start(handle, regionId) {
		loadingHandle.value = handle;
		error.value = "";
		try {
			const p = (await storeFetch(`/api/store/products/${handle}`, { query: { regionId } })).product;
			const buyable = p.variants.filter((v) => v.inStock && v.price);
			if (p.variants.length === 1 && buyable.length === 1) {
				await cartStore.add(buyable[0].id, 1, regionId);
				return;
			}
			product.value = p;
			open.value = true;
		} catch (err) {
			error.value = apiErrorMessage(err, "Could not add to cart");
		} finally {
			loadingHandle.value = null;
		}
	}
	return {
		product,
		open,
		loadingHandle,
		error,
		start
	};
});
export { useRegion as i, Price_default as n, useWishlistStore as r, useQuickAddStore as t };

//# sourceMappingURL=quick-add-EAizOBhm.js.map