import { r as useCookie } from '../virtual/entry.mjs';
import { s as storeFetch } from './Image-BhDJ_NnQ.mjs';
import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

function apiErrorMessage(err, fallback = "Something went wrong") {
  var _a;
  return ((_a = err == null ? void 0 : err.data) == null ? void 0 : _a.message) || fallback;
}
var useCartStore = defineStore("cart", () => {
  const cookie = useCookie("kola_cart", {
    sameSite: "lax",
    maxAge: 1209600
  });
  const cart = ref(null);
  const drawerOpen = ref(false);
  const busy = ref(false);
  const error = ref("");
  const notice = ref("");
  const count = computed(() => {
    var _a, _b;
    return (_b = (_a = cart.value) == null ? void 0 : _a.totals.itemCount) != null ? _b : 0;
  });
  async function run(fn) {
    var _a;
    busy.value = true;
    error.value = "";
    try {
      const res = await fn();
      cart.value = res.cart;
      cookie.value = res.cart.id;
      if ((_a = res.removedItems) == null ? void 0 : _a.length) notice.value = `${res.removedItems.join(", ")} isn't available in this region and was removed.`;
      return res.cart;
    } catch (err) {
      error.value = apiErrorMessage(err);
      throw err;
    } finally {
      busy.value = false;
    }
  }
  async function load() {
    if (!cookie.value) return null;
    try {
      const res = await storeFetch(`/api/store/carts/${cookie.value}`);
      if (res.cart.completedAt) {
        cookie.value = null;
        cart.value = null;
        return null;
      }
      cart.value = res.cart;
    } catch {
      cookie.value = null;
      cart.value = null;
    }
    return cart.value;
  }
  async function ensure(regionId) {
    if (cart.value) return cart.value;
    if (await load()) return cart.value;
    return run(() => storeFetch("/api/store/carts", {
      method: "POST",
      body: { regionId }
    }));
  }
  async function add(variantId, quantity = 1, regionId) {
    const c = await ensure(regionId);
    await run(() => storeFetch(`/api/store/carts/${c.id}/line-items`, {
      method: "POST",
      body: {
        variantId,
        quantity
      }
    }));
    drawerOpen.value = true;
  }
  const update = (lineId, quantity) => run(() => storeFetch(`/api/store/carts/${cart.value.id}/line-items/${lineId}`, {
    method: "POST",
    body: { quantity }
  }));
  const remove = (lineId) => run(() => storeFetch(`/api/store/carts/${cart.value.id}/line-items/${lineId}`, { method: "DELETE" }));
  const applyCode = (code) => run(() => storeFetch(`/api/store/carts/${cart.value.id}/promotions`, {
    method: "POST",
    body: { code }
  }));
  const removeCode = (code) => run(() => storeFetch(`/api/store/carts/${cart.value.id}/promotions/${encodeURIComponent(code)}`, { method: "DELETE" }));
  const updateCart = (body) => run(() => storeFetch(`/api/store/carts/${cart.value.id}`, {
    method: "POST",
    body
  }));
  async function setRegion(regionId) {
    if (cart.value && cart.value.regionId !== regionId) await updateCart({ regionId });
  }
  function clear() {
    cookie.value = null;
    cart.value = null;
  }
  return {
    cart,
    drawerOpen,
    busy,
    error,
    notice,
    count,
    run,
    load,
    ensure,
    add,
    update,
    remove,
    applyCode,
    removeCode,
    updateCart,
    setRegion,
    clear
  };
});

export { apiErrorMessage as a, useCartStore as u };
//# sourceMappingURL=cart-6j_NexQh.mjs.map
