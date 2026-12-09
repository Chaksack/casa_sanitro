import { defineStore } from 'pinia'

export interface QuickAddVariant {
  id: string
  title: string
  options: Record<string, string>
  price: { amount: number; originalAmount: number; currencyCode: string } | null
  inStock: boolean
}
export interface QuickAddProduct {
  id: string
  title: string
  handle: string
  thumbnail: string | null
  options: { title: string; values: string[] }[]
  variants: QuickAddVariant[]
}

/**
 * "Add to cart" from a product card. A product with a single variant goes straight into the cart;
 * one with options opens a small dialog to choose them, so we never add a variant the shopper
 * didn't pick.
 */
export const useQuickAddStore = defineStore('quick-add', () => {
  const cartStore = useCartStore()
  const product = ref<QuickAddProduct | null>(null)
  const open = ref(false)
  const loadingHandle = ref<string | null>(null)
  const error = ref('')

  async function start(handle: string, regionId?: string) {
    loadingHandle.value = handle
    error.value = ''
    try {
      const res = await storeFetch<{ product: QuickAddProduct }>(`/api/store/products/${handle}`, { query: { regionId } })
      const p = res.product
      const buyable = p.variants.filter((v) => v.inStock && v.price)
      if (p.variants.length === 1 && buyable.length === 1) {
        await cartStore.add(buyable[0]!.id, 1, regionId)
        return
      }
      product.value = p
      open.value = true
    } catch (err) {
      error.value = apiErrorMessage(err, 'Could not add to cart')
    } finally {
      loadingHandle.value = null
    }
  }

  return { product, open, loadingHandle, error, start }
})
