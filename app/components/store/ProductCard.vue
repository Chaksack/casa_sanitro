<script setup lang="ts">
import { Heart, ShoppingCart } from '@lucide/vue'

export interface ProductCardData {
  id: string
  title: string
  handle: string
  subtitle: string | null
  thumbnail: string | null
  collection: { title: string; handle: string } | null
  price: { amount: number; originalAmount: number; currencyCode: string } | null
  priceVaries: boolean
  inStock: boolean
}
const props = defineProps<{ product: ProductCardData; eager?: boolean }>()

const wishlist = useWishlistStore()
const quick = useQuickAddStore()
const { regionQuery } = useRegion()

const savePercent = computed(() => {
  const p = props.product.price
  if (!p || !p.originalAmount || p.originalAmount <= p.amount) return 0
  return Math.round(((p.originalAmount - p.amount) / p.originalAmount) * 100)
})
// The wishlist lives in localStorage, so it's only known after hydration.
const saved = computed(() => wishlist.ready && wishlist.has(props.product.handle))
const adding = computed(() => quick.loadingHandle === props.product.handle)
</script>

<template>
  <article class="card">
    <div class="card__media">
      <StoreImage :src="product.thumbnail" :alt="product.title" :seed="product.handle" :eager="eager" ratio="1" />
      <span v-if="savePercent" class="card__badge card__badge--deal">Save {{ savePercent }}%</span>
      <span v-else-if="!product.inStock" class="card__badge card__badge--out">Sold out</span>
      <button
        type="button"
        class="card__wish"
        :class="{ 'is-saved': saved }"
        :aria-pressed="saved"
        :aria-label="saved ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`"
        @click="wishlist.toggle(product.handle)"
      >
        <Heart :size="18" :stroke-width="1.8" aria-hidden="true" />
      </button>
    </div>
    <div class="card__body">
      <h3 class="card__title">
        <NuxtLink :to="`/products/${product.handle}`" class="card__link">{{ product.title }}</NuxtLink>
      </h3>
      <p v-if="product.subtitle" class="card__sub">{{ product.subtitle }}</p>
      <p class="card__price" :class="{ 'card__price--deal': savePercent }"><StorePrice :price="product.price" :from="product.priceVaries" /></p>
      <button
        type="button"
        class="card__add"
        :disabled="!product.inStock || !product.price || adding"
        :aria-busy="adding || undefined"
        @click="quick.start(product.handle, regionQuery)"
      >
        <ShoppingCart :size="15" :stroke-width="2" aria-hidden="true" />
        {{ !product.inStock ? 'Sold out' : adding ? 'Adding…' : 'Add to cart' }}<span class="sr-only">{{ product.title }}</span>
      </button>
    </div>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--paper);
  border: 1px solid var(--rule);
  border-radius: 12px;
  min-width: 0;
  overflow: hidden;
}
.card:hover {
  border-color: var(--rule-strong);
}
.card__media {
  position: relative;
  padding: 6px 6px 0;
}
.card__media :deep(.store-img) {
  border-radius: 8px;
}
/* The title link covers the whole card; the buttons sit above it. */
.card__link {
  color: inherit;
  text-decoration: none;
}
.card__link::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 1;
}
.card__link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.card__link:focus-visible {
  outline: none;
}
.card:has(.card__link:focus-visible) {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}
.card__badge {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 3px 8px;
  border-radius: 6px;
  font-family: var(--font-label);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.card__badge--deal {
  background: var(--deal);
  color: #ffffff;
}
.card__badge--out {
  background: var(--ink);
  color: #ffffff;
}
.card__wish {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--rule);
  background: rgba(255, 255, 255, 0.92);
  color: var(--ink);
  display: grid;
  place-items: center;
  cursor: pointer;
}
.card__wish:hover {
  border-color: var(--ink);
}
.card__wish.is-saved {
  background: var(--ink);
  border-color: var(--ink);
  color: #ffffff;
}
.card__wish.is-saved :deep(svg) {
  fill: currentColor;
}
.card__body {
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}
.card__title {
  font-size: 14px;
  font-weight: 500;
  line-height: 1.45;
  color: var(--ink);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.card__sub {
  font-family: var(--font-utility);
  font-size: 12px;
  font-weight: 400;
  color: var(--ink-3);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.card__price {
  margin-top: auto;
  padding-top: 10px;
  font-size: 16px;
  font-weight: 600;
  color: var(--ink);
}
.card__price :deep(.price) {
  flex-wrap: wrap;
  column-gap: 8px;
  row-gap: 0;
}
.card__price :deep(.price__from) {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-3);
}
.card__price--deal :deep(.price__sale) {
  color: var(--deal);
}
.card__price :deep(.price__was) {
  font-size: 13px;
  font-weight: 500;
  color: var(--ink-3);
}
.card__add {
  position: relative;
  z-index: 2;
  margin-top: 12px;
  height: 38px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 0;
  border-radius: 8px;
  background: var(--key);
  color: var(--key-text);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: var(--key-shadow);
}
.card__add:hover:not(:disabled) {
  background: var(--key-hover);
}
.card__add:disabled {
  background: var(--putty-inset);
  color: var(--ink-3);
  box-shadow: none;
  cursor: not-allowed;
}
</style>
