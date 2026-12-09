<script setup lang="ts">
import { Heart, Menu, Search, ShoppingCart, User, X } from '@lucide/vue'

const cartStore = useCartStore()
const wishlist = useWishlistStore()
const { session } = useUserSession()
const route = useRoute()
const router = useRouter()
const menuOpen = ref(false)
watch(() => route.fullPath, () => (menuOpen.value = false))

const customer = computed(() => session.value?.customer ?? null)
const firstName = computed(() => customer.value?.name?.split(' ')[0] || 'Account')

// Every link in the category row, so only the most specific match is marked current
// (a subcategory doesn't also light up its department).
const allLinks = ['/shop', ...DEPARTMENTS.flatMap((d) => [d.to, ...d.nav.map((n) => n.to)])]
const activeTo = computed(() =>
  allLinks.filter((to) => route.path === to || route.path.startsWith(`${to}/`)).sort((a, b) => b.length - a.length)[0],
)
const current = (to: string) => (activeTo.value === to ? 'page' : undefined)

const term = ref(typeof route.query.q === 'string' ? route.query.q : '')
watch(() => route.query.q, (q) => (term.value = typeof q === 'string' ? q : ''))
function search() {
  const q = term.value.trim()
  router.push({ path: '/shop', query: q ? { q } : {} })
}
</script>

<template>
  <div class="utility">
    <div class="utility__inner">
      <NuxtLink to="/collections/stay-powered" class="utility__deal">Year-end deals: up to 25% off backup power</NuxtLink>
      <span class="utility__extra">Same or next-day delivery in Accra and Tema</span>
      <span class="utility__spacer" />
      <NuxtLink to="/order/lookup" class="utility__link">Find an order</NuxtLink>
      <NuxtLink to="/about#trade" class="utility__link">Trade accounts</NuxtLink>
    </div>
  </div>

  <header class="site-header">
    <div class="island">
      <div class="island__top">
        <NuxtLink to="/" class="logo">
          <img src="/images/parwani.svg" alt="Parwani" width="114" height="35" class="logo__img" fetchpriority="high">
        </NuxtLink>

        <form class="search" role="search" action="/shop" @submit.prevent="search">
          <label for="site-search" class="sr-only">Search products</label>
          <Search :size="16" :stroke-width="1.8" class="search__icon" aria-hidden="true" />
          <input id="site-search" v-model="term" type="search" name="q" placeholder="Search taps, cable, freezers, printers" autocomplete="off" enterkeyhint="search">
          <button type="submit" class="search__btn">Search</button>
        </form>

        <div class="actions">
          <StoreRegionSelect class="actions__region" />
          <div class="account">
            <NuxtLink v-if="customer" to="/account" class="account__link">Hi, {{ firstName }}</NuxtLink>
            <template v-else>
              <NuxtLink to="/account/login" class="account__link">Sign in</NuxtLink>
              <NuxtLink to="/account/register" class="account__link account__link--quiet">Create account</NuxtLink>
            </template>
          </div>
          <NuxtLink :to="customer ? '/account' : '/account/login'" class="icon-btn show-sm" :aria-label="customer ? 'Your account' : 'Sign in'">
            <User :size="18" :stroke-width="1.8" aria-hidden="true" />
          </NuxtLink>
          <NuxtLink to="/wishlist" class="icon-btn wish-link" :aria-label="`Wishlist, ${wishlist.count} saved`">
            <Heart :size="18" :stroke-width="1.8" aria-hidden="true" />
            <ClientOnly><span v-if="wishlist.count" class="wish-link__count num" aria-hidden="true">{{ wishlist.count }}</span></ClientOnly>
          </NuxtLink>
          <button type="button" class="cart-key" :aria-label="`Cart, ${cartStore.count} items`" @click="cartStore.drawerOpen = true">
            <ShoppingCart :size="16" :stroke-width="2" aria-hidden="true" />
            <span class="num">{{ cartStore.count }}</span>
          </button>
          <button type="button" class="icon-btn show-sm" :aria-expanded="menuOpen" aria-controls="mobile-menu" :aria-label="menuOpen ? 'Close menu' : 'Open menu'" @click="menuOpen = !menuOpen">
            <X v-if="menuOpen" :size="18" :stroke-width="1.8" aria-hidden="true" />
            <Menu v-else :size="18" :stroke-width="1.8" aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav class="cats" aria-label="Categories">
        <NuxtLink to="/shop" class="cats__link" :class="{ 'is-active': activeTo === '/shop' }" :aria-current="current('/shop')">Shop all</NuxtLink>
        <div v-for="d in DEPARTMENTS" :key="d.handle" class="cats__dept" :class="`cats__dept--${d.handle}`">
          <NuxtLink :to="d.to" class="cats__dept-name" :class="{ 'is-active': activeTo === d.to }" :aria-current="current(d.to)">
            <img :src="d.logo.src" :alt="d.name" :width="d.logo.width" :height="d.logo.height" class="cats__logo">
          </NuxtLink>
          <NuxtLink v-for="n in d.nav" :key="n.to" :to="n.to" class="cats__link" :class="{ 'is-active': activeTo === n.to }" :aria-current="current(n.to)">{{ n.label }}</NuxtLink>
        </div>
      </nav>

      <div v-if="menuOpen" id="mobile-menu" class="mobile-menu">
        <template v-if="customer">
          <NuxtLink to="/account" class="mobile-menu__link">Your account</NuxtLink>
        </template>
        <template v-else>
          <NuxtLink to="/account/login" class="mobile-menu__link">Sign in</NuxtLink>
          <NuxtLink to="/account/register" class="mobile-menu__link">Create account</NuxtLink>
        </template>
        <NuxtLink v-for="d in DEPARTMENTS" :key="d.handle" :to="d.to" class="mobile-menu__link mobile-menu__dept">
          <img :src="d.logo.src" :alt="d.name" :width="d.logo.width" :height="d.logo.height" class="mobile-menu__logo">
          <span class="mobile-menu__note">{{ d.short }}</span>
        </NuxtLink>
        <NuxtLink to="/order/lookup" class="mobile-menu__link">Find an order</NuxtLink>
        <NuxtLink to="/about#trade" class="mobile-menu__link">Trade accounts</NuxtLink>
        <NuxtLink to="/about" class="mobile-menu__link">About</NuxtLink>
        <div class="mobile-menu__region"><StoreRegionSelect /></div>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* Utility line: small monospace annotations above the island. */
.utility__inner {
  max-width: 1252px;
  margin: 0 auto;
  padding: 10px 24px 0;
  display: flex;
  align-items: center;
  gap: 24px;
  font-family: var(--font-utility);
  font-size: 12px;
  font-weight: 400;
  line-height: 1.6;
  letter-spacing: 0.017em;
}
.utility__deal {
  color: var(--coral);
}
.utility__extra,
.utility__link {
  color: var(--ink-2);
  white-space: nowrap;
}
.utility__link:hover,
.utility__deal:hover {
  color: var(--ink);
  text-decoration: none;
}
.utility__spacer {
  flex: 1;
}

/* Floating navigation island */
.site-header {
  position: sticky;
  top: 0;
  z-index: 20;
  padding: 12px 24px 0;
}
.island {
  max-width: 1204px;
  margin: 0 auto;
  border-radius: 16px;
  background: var(--glass-bg);
  border: 1px solid var(--hairline);
  box-shadow: var(--glass-shadow);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
.island__top {
  min-height: 64px;
  padding: 12px 16px 12px 20px;
  display: flex;
  align-items: center;
  gap: 24px;
}
.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--ink);
  text-decoration: none;
  flex: none;
}
.logo:hover {
  text-decoration: none;
}
.logo__img {
  display: block;
  width: 114px;
  height: auto;
}

.search {
  position: relative;
  flex: 1;
  min-width: 0;
  max-width: 560px;
  display: flex;
  align-items: center;
}
.search__icon {
  position: absolute;
  left: 12px;
  color: var(--ink-3);
  pointer-events: none;
}
.search input {
  width: 100%;
  height: 40px;
  padding: 0 84px 0 36px;
  border-radius: 8px;
  border: 1px solid var(--hover-wash);
  background: var(--hover-wash);
  color: var(--ink);
  font-size: 14px;
}
.search input::placeholder {
  color: var(--ink-3);
}
.search input:focus {
  outline: none;
  border-color: rgba(11, 12, 14, 0.3);
}
.search input::-webkit-search-cancel-button {
  display: none;
}
.search__btn {
  position: absolute;
  right: 4px;
  height: 32px;
  padding: 0 12px;
  border: 0;
  border-radius: 6px;
  background: var(--secondary-bg);
  box-shadow: var(--secondary-ring);
  color: var(--ink);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}
.search__btn:hover {
  box-shadow: var(--secondary-ring-hover);
}

.actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 16px;
  flex: none;
}
.actions :deep(.region select) {
  height: 36px;
  border-radius: 8px;
  border-color: var(--hover-wash);
  background: var(--hover-wash);
  color: var(--ink-2);
}
.account {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 14px;
}
.account__link {
  color: var(--ink);
  white-space: nowrap;
}
.account__link--quiet {
  color: var(--ink-2);
}
.account__link:hover {
  color: var(--ink);
  text-decoration: none;
}
.icon-btn {
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  color: var(--ink);
  background: none;
  border: 0;
  cursor: pointer;
}
.icon-btn:hover {
  background: var(--hairline);
}
.cart-key {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 8px 12px;
  border: 0;
  border-radius: 8px;
  background: var(--key);
  color: var(--key-text);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  box-shadow: var(--key-shadow);
}
.cart-key:hover {
  background: var(--key-hover);
}
.cart-key:active {
  background: var(--key-active);
}
.wish-link {
  position: relative;
}
.wish-link__count {
  position: absolute;
  top: 3px;
  right: 1px;
  min-width: 17px;
  height: 17px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--ink);
  color: #ffffff;
  font-size: 10px;
  line-height: 17px;
  text-align: center;
}
.show-sm {
  display: none;
}

/* Category row inside the island */
.cats {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 6px 12px;
  border-top: 1px solid var(--hairline);
  overflow-x: auto;
  scrollbar-width: none;
}
.cats::-webkit-scrollbar {
  display: none;
}
.cats__link {
  flex: none;
  padding: 6px 10px;
  border-radius: 8px;
  color: var(--ink-2);
  font-size: 13px;
  white-space: nowrap;
  text-decoration: none;
}
.cats__link:hover,
.cats__link.is-active {
  color: var(--ink);
  background: var(--hover-wash);
  text-decoration: none;
}
.cats__dept {
  flex: none;
  display: flex;
  align-items: center;
  gap: 2px;
  padding-left: 10px;
  margin-left: 8px;
  border-left: 1px solid var(--hairline);
}
.cats__dept-name {
  display: inline-flex;
  align-items: center;
  padding: 0 4px;
  border-radius: 8px;
  white-space: nowrap;
  text-decoration: none;
}
/* The department logos keep their brand colours; their files carry a little built-in padding. */
.cats__logo {
  display: block;
  width: auto;
  height: 32px;
}
.cats__dept-name:hover,
.cats__dept-name.is-active {
  background: var(--hover-wash);
  text-decoration: none;
}

/* Mobile menu */
.mobile-menu {
  display: flex;
  flex-direction: column;
  padding: 4px 16px 16px;
  border-top: 1px solid var(--hairline);
}
.mobile-menu__link {
  min-height: 44px;
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--ink);
  border-bottom: 1px solid var(--hairline);
}
.mobile-menu__logo {
  display: block;
  width: auto;
  height: 34px;
  margin-left: -4px;
}
.mobile-menu__note {
  margin-left: auto;
  font-family: var(--font-utility);
  font-size: 12px;
  color: var(--ink-3);
}
.mobile-menu__region {
  padding-top: 12px;
}

@media (max-width: 1100px) {
  .utility__extra {
    display: none;
  }
  .account__link--quiet {
    display: none;
  }
}
@media (max-width: 900px) {
  .island__top {
    flex-wrap: wrap;
    row-gap: 10px;
    padding: 10px 10px 12px 14px;
  }
  .search {
    order: 3;
    flex-basis: 100%;
    max-width: none;
  }
  .actions > .actions__region,
  .account {
    display: none;
  }
  .show-sm {
    display: inline-grid;
  }
  .actions {
    gap: 4px;
  }
  .cats {
    mask-image: linear-gradient(to right, #000 85%, transparent);
    -webkit-mask-image: linear-gradient(to right, #000 85%, transparent);
  }
}
@media (max-width: 560px) {
  .site-header {
    padding: 8px 12px 0;
  }
  .logo__img {
    width: 98px;
  }
  .utility__inner {
    padding: 8px 16px 0;
  }
  .utility__link {
    display: none;
  }
}
</style>
