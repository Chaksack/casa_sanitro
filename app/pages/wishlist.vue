<script setup lang="ts">
import { Heart } from '@lucide/vue'
import type { ProductCardData } from '~/components/store/ProductCard.vue'

useSeoMeta({ title: 'Wishlist · Parwani', robots: 'noindex' })

interface DetailVariant {
  price: { amount: number; originalAmount: number; currencyCode: string } | null
  inStock: boolean
}
interface Detail {
  id: string
  title: string
  handle: string
  subtitle: string | null
  thumbnail: string | null
  collection: { title: string; handle: string } | null
  images: { url: string }[]
  variants: DetailVariant[]
}

const wishlist = useWishlistStore()
const { regionQuery } = useRegion()
const products = ref<ProductCardData[]>([])
const loading = ref(true)

/** The card shows the lowest variant price, like the catalog listing does. */
function toCard(p: Detail): ProductCardData {
  const priced = p.variants.filter((v) => v.price).sort((a, b) => a.price!.amount - b.price!.amount)
  const cheapest = priced[0]?.price ?? null
  return {
    id: p.id,
    title: p.title,
    handle: p.handle,
    subtitle: p.subtitle,
    thumbnail: p.thumbnail ?? p.images[0]?.url ?? null,
    collection: p.collection,
    price: cheapest,
    priceVaries: new Set(priced.map((v) => v.price!.amount)).size > 1,
    inStock: p.variants.some((v) => v.inStock),
  }
}

async function load() {
  loading.value = true
  const list = [...wishlist.handles]
  const results = await Promise.all(
    list.map((h) =>
      storeFetch<{ product: Detail }>(`/api/store/products/${h}`, { query: { regionId: regionQuery.value } })
        .then((r) => r.product)
        .catch(() => null),
    ),
  )
  // Products that were removed from the catalog drop off the list.
  for (const [i, r] of results.entries()) if (!r) wishlist.remove(list[i]!)
  products.value = results.filter((r): r is Detail => Boolean(r)).map(toCard)
  loading.value = false
}

// Removing a heart on this page takes the card away straight away.
const visible = computed(() => products.value.filter((p) => wishlist.has(p.handle)))

onMounted(() => {
  if (!wishlist.ready) wishlist.hydrate()
  load()
})
watch(regionQuery, load)
</script>

<template>
  <div class="wishlist">
    <header class="wishlist__head">
      <div>
        <h1 class="section-heading">Wishlist</h1>
        <p class="wishlist__sub">
          <template v-if="loading">Loading your saved products</template>
          <template v-else-if="visible.length">{{ visible.length }} saved {{ visible.length === 1 ? 'product' : 'products' }}, kept on this device</template>
          <template v-else>Nothing saved yet</template>
        </p>
      </div>
      <UiButton v-if="!loading && visible.length" @click="wishlist.clear()">Clear wishlist</UiButton>
    </header>

    <div v-if="!loading && !visible.length" class="empty">
      <span class="empty__icon" aria-hidden="true"><Heart :size="22" :stroke-width="1.8" /></span>
      <p class="empty__title">Save products for later</p>
      <p class="empty__text">Tap the heart on any product to keep it here. Your wishlist stays on this device.</p>
      <UiButton variant="primary" to="/shop">Browse products</UiButton>
    </div>

    <ul v-else class="grid" :aria-busy="loading || undefined">
      <li v-for="p in visible" :key="p.id"><StoreProductCard :product="p" /></li>
    </ul>
  </div>
</template>

<style scoped>
.wishlist {
  padding-top: 48px;
}
.wishlist__head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 32px;
}
.wishlist__sub {
  margin-top: 6px;
  color: var(--ink-3);
  font-size: 15px;
}
.grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 16px;
}
.empty {
  max-width: 420px;
  margin: 48px auto 0;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.empty__icon {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: 1px solid var(--rule-strong);
  display: grid;
  place-items: center;
  margin-bottom: 6px;
}
.empty__title {
  font-size: 18px;
  color: var(--ink);
}
.empty__text {
  color: var(--ink-2);
  margin-bottom: 10px;
}
</style>
