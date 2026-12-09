/** Load the saved wishlist from localStorage once the app starts in the browser. */
export default defineNuxtPlugin(() => {
  useWishlistStore().hydrate()
})
