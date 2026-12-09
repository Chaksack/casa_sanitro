<script setup lang="ts">
import { HardHat, ShieldCheck, Truck, Wrench } from '@lucide/vue'
import type { ProductCardData } from '~/components/store/ProductCard.vue'
import type { Department } from '~/utils/departments'

useSeoMeta({
  title: 'Parwani · Casa Sanitro and Electrowe',
  description: 'Two departments, one store. Casa Sanitro for plumbing and electrical supplies; Electrowe for home appliances, office electronics and backup power. Delivered across Ghana.',
  ogTitle: 'Parwani',
  ogDescription: 'Casa Sanitro for plumbing and electrical. Electrowe for electronics and appliances.',
})

const img = (handle: string) => `/images/products/${handle}.svg`
const { regionQuery } = useRegion()
type List = { data: ProductCardData[] }

const [all, ...deptRails] = await Promise.all([
  useStoreFetch<List>('/api/store/products', { key: 'home-all', query: computed(() => ({ limit: 50, order: 'newest', regionId: regionQuery.value })), default: () => ({ data: [] }) }),
  ...DEPARTMENTS.map((d) =>
    useStoreFetch<List>('/api/store/products', {
      key: `home-dept-${d.handle}`,
      query: computed(() => ({ category: d.handle, order: 'newest', limit: 8, regionId: regionQuery.value })),
      default: () => ({ data: [] }),
    }),
  ),
])
// Biggest saving first.
const deals = computed(() =>
  all.data.value.data
    .filter((p) => p.price && p.price.originalAmount > p.price.amount)
    .sort((a, b) => b.price!.originalAmount - b.price!.amount - (a.price!.originalAmount - a.price!.amount))
    .slice(0, 8),
)

const scenes: Record<Department['handle'], string[]> = {
  'casa-sanitro': ['close-coupled-wc', 'basin-mixer-tap', 'consumer-unit-rcd'],
  electrowe: ['inverter-split-ac', 'smart-tv-55', 'ups-1500va'],
}
const departments = DEPARTMENTS.map((d, i) => ({ ...d, products: deptRails[i]!.data, scene: scenes[d.handle] }))

const projects = [
  { handle: 'trade-essentials', title: 'Trade Essentials', text: 'Pipe, cable, fittings and fixtures from Casa Sanitro.', image: 'twin-earth-cable-100m' },
  { handle: 'home-comfort', title: 'Home Comfort', text: 'Air conditioners, fans, freezers and microwaves.', image: 'standing-fan' },
  { handle: 'office-setup', title: 'Office Setup', text: 'Printers, monitors and a UPS for every desk.', image: 'full-hd-monitor' },
  { handle: 'stay-powered', title: 'Stay Powered', text: 'Stabilisers and surge protection for lights-out days.', image: 'voltage-stabiliser' },
]

const promises = [
  { icon: ShieldCheck, title: 'Genuine stock', note: 'Warranty', text: 'Manufacturer warranty on every appliance and fitting, and we handle the claims.' },
  { icon: Truck, title: 'Fast delivery', note: '1–4 days', text: 'Same or next day in Accra and Tema, 2–4 working days across Ghana.' },
  { icon: Wrench, title: 'Installation', note: 'On request', text: 'Vetted plumbers, electricians and technicians to fit what you buy.' },
  { icon: HardHat, title: 'Trade pricing', note: 'Contractors', text: 'Volume pricing, collection in Tema and monthly credit once approved.' },
]
</script>

<template>
  <div class="home">
    <!-- Opening: a modest centred headline -->
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero__text">
        <p class="eyebrow">Two departments, one store</p>
        <h1 id="hero-title" class="hero__title">Fit it, wire it, plug it in.</h1>
        <p class="hero__lead">Casa Sanitro for plumbing and electrical. Electrowe for electronics and appliances. Delivered across Ghana.</p>
        <div class="hero__actions">
          <UiButton variant="primary" :to="DEPARTMENTS[0]!.to">Shop Casa Sanitro</UiButton>
          <UiButton :to="DEPARTMENTS[1]!.to">Shop Electrowe</UiButton>
        </div>
        <div class="hero__utility">
          <NuxtLink to="/about#trade">Trade pricing for contractors</NuxtLink>
          <NuxtLink to="/about#visit">Collect in Tema or Osu</NuxtLink>
        </div>
      </div>

      <div v-if="deals.length" class="frame">
        <div class="frame__window">
          <div class="pair">
            <h2 class="pair__title">Deals of the week</h2>
            <p class="pair__sub">Up to 25% off heaters, backup power and appliances.</p>
          </div>
          <ul class="rail">
            <li v-for="(p, i) in deals" :key="p.id"><StoreProductCard :product="p" :eager="i < 2" /></li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Category index -->
    <section class="chapter" aria-labelledby="index-title">
      <div class="pair">
        <h2 id="index-title" class="pair__title">Shop by category</h2>
        <p class="pair__sub">Every aisle in both departments, from pipe to printers.</p>
      </div>
      <div class="cat-blocks">
        <div v-for="d in DEPARTMENTS" :key="d.handle" class="cat-block" :class="`cat-block--${d.handle}`">
          <div class="cat-block__head">
            <NuxtLink :to="d.to" class="cat-block__brand">
              <img :src="d.logo.src" :alt="d.name" :width="d.logo.width" :height="d.logo.height" loading="lazy" class="cat-block__logo">
            </NuxtLink>
            <p class="cat-block__short">{{ d.short }}</p>
            <UiButton :to="d.to" size="sm" class="cat-block__all">Shop all {{ d.name }}</UiButton>
          </div>
          <nav v-for="sec in d.sections" :key="sec.to" class="cat-row" :aria-label="`${d.name}: ${sec.label}`">
            <NuxtLink v-if="d.sections.length > 1" :to="sec.to" class="cat-row__label">{{ sec.label }}</NuxtLink>
            <ul class="cat-grid" :class="`cat-grid--${sec.links.length}`">
              <li v-for="l in sec.links" :key="l.to">
                <NuxtLink :to="l.to" class="cat-tile">
                  <span class="cat-tile__img"><img v-if="l.image" :src="img(l.image)" alt="" width="200" height="250" loading="lazy"></span>
                  <span class="cat-tile__text">
                    <span class="cat-tile__name">{{ l.label }}</span>
                    <span v-if="l.blurb" class="cat-tile__blurb">{{ l.blurb }}</span>
                  </span>
                </NuxtLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </section>

    <!-- Departments -->
    <section class="chapter" aria-labelledby="depts-title">
      <div class="pair">
        <h2 id="depts-title" class="pair__title">Two departments</h2>
        <p class="pair__sub">One account, one basket and one delivery for both.</p>
      </div>
      <ul class="depts">
        <li v-for="d in departments" :key="d.handle">
          <NuxtLink :to="d.to" class="shell" :class="`shell--${d.handle}`">
            <span class="shell__text">
              <span class="shell__title"><img :src="d.logo.src" :alt="d.name" :width="d.logo.width" :height="d.logo.height" loading="lazy" class="shell__logo"></span>
              <span class="shell__desc">{{ d.description }}</span>
              <span class="shell__more">Shop {{ d.name }}</span>
            </span>
            <span class="shell__scene" aria-hidden="true">
              <img v-for="(s, i) in d.scene" :key="s" :src="img(s)" alt="" width="200" height="250" loading="lazy" class="scene-img" :class="`scene-img--${i}`">
            </span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <!-- New in each department -->
    <section v-for="d in departments" :key="`rail-${d.handle}`" class="chapter chapter--tight" :aria-labelledby="`rail-${d.handle}`">
      <div class="pair pair--row">
        <div>
          <h2 :id="`rail-${d.handle}`" class="pair__title">New at {{ d.name }}</h2>
          <p class="pair__sub">{{ d.short }}</p>
        </div>
        <UiButton :to="d.to">Shop all</UiButton>
      </div>
      <ul v-if="d.products.value.data.length" class="rail">
        <li v-for="p in d.products.value.data" :key="p.id"><StoreProductCard :product="p" /></li>
      </ul>
    </section>

    <!-- Collections -->
    <section class="chapter" aria-labelledby="projects-title">
      <div class="pair pair--row">
        <div>
          <h2 id="projects-title" class="pair__title">Shop by project</h2>
          <p class="pair__sub">Ready-made lists for the house, the site and the office.</p>
        </div>
        <UiButton to="/collections">All collections</UiButton>
      </div>
      <ul class="projects">
        <li v-for="c in projects" :key="c.handle">
          <NuxtLink :to="`/collections/${c.handle}`" class="project">
            <img :src="img(c.image)" alt="" width="240" height="300" loading="lazy" class="project__img">
            <span class="project__title">{{ c.title }}</span>
            <span class="project__desc">{{ c.text }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <!-- Promises -->
    <section class="chapter" aria-labelledby="promises-title">
      <div class="pair">
        <h2 id="promises-title" class="pair__title">Why shop at Parwani</h2>
        <p class="pair__sub">What comes with every order.</p>
      </div>
      <ul class="promises">
        <li v-for="p in promises" :key="p.title" class="glass">
          <span class="glass__head">
            <span class="glass__title"><component :is="p.icon" :size="16" :stroke-width="1.8" aria-hidden="true" /> {{ p.title }}</span>
            <span class="glass__note">{{ p.note }}</span>
          </span>
          <span class="glass__text">{{ p.text }}</span>
        </li>
      </ul>
    </section>

    <!-- Final call -->
    <section class="final" aria-labelledby="final-title">
      <h2 id="final-title" class="final__title">Trade prices for plumbers, electricians and contractors.</h2>
      <p class="final__sub">Bulk orders held at the Casa Sanitro counter in Tema, delivery to site, monthly credit.</p>
      <div class="hero__actions">
        <UiButton variant="primary" to="/about#trade">Open a trade account</UiButton>
        <UiButton to="/about#visit">Visit Tema or Osu</UiButton>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Opening */
.hero {
  position: relative;
  padding: 104px 0 0;
}
.hero__text {
  position: relative;
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}
.hero__title {
  text-wrap: balance;
  font-size: 64px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: 0;
  color: var(--ink);
  font-feature-settings: 'liga' 0, 'ss02', 'ss08';
}
.hero__lead {
  font-size: 16px;
  line-height: 1.6;
  color: var(--ink-2);
  max-width: 460px;
}
.hero__actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 8px;
}
.hero__utility {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
  font-family: var(--font-utility);
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.017em;
}
.hero__utility a {
  color: var(--ink-2);
  border-radius: 4px;
}
.hero__utility a:hover {
  color: var(--ink);
  text-decoration: none;
}

/* Luminous demonstration frame */
.frame {
  position: relative;
  margin: 72px auto 0;
  max-width: 1204px;
  padding: 8px;
  border-radius: 19px;
  background: #f5f5f5;
  border: 1px solid var(--hairline);
  box-shadow: 0 20px 60px rgba(15, 16, 20, 0.06), inset 0 1px 0 0 #ffffff;
  backdrop-filter: blur(2px);
  -webkit-backdrop-filter: blur(2px);
}
.frame__window {
  border-radius: 12px;
  background: var(--paper);
  padding: 24px;
  border: 1px solid var(--hairline);
}

/* Chapters and heading pairs */
.chapter {
  padding-top: 128px;
}
.chapter--tight {
  padding-top: 96px;
}
.pair {
  margin-bottom: 40px;
}
.pair--row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.frame .pair {
  margin-bottom: 24px;
}
.frame .pair__title {
  color: var(--deal);
}
.pair__title,
.pair__sub {
  font-size: 20px;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: 0.005em;
}
.pair__title {
  color: var(--ink);
}
.pair__sub {
  color: var(--ink-3);
}

/* Rails */
.rail {
  list-style: none;
  margin: 0;
  padding: 0 0 4px;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(200px, 1fr);
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
  scrollbar-color: #d4d4d7 transparent;
}
.rail > li {
  scroll-snap-align: start;
  min-width: 200px;
  max-width: 260px;
}

/* Shop by category: one block per department, image tiles per category */
.cat-blocks {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.cat-block {
  padding: 24px;
  border: 1px solid var(--rule);
  border-radius: 16px;
  background: var(--paper);
}
.cat-block__head {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}
.cat-block__brand {
  display: block;
  flex: none;
}
.cat-block__logo {
  display: block;
  width: auto;
  height: auto;
  max-height: 56px;
  max-width: 220px;
  margin: -6px 0 -6px -6px; /* the logo files carry a little built-in padding */
}
.cat-block__short {
  font-family: var(--font-utility);
  font-size: 12px;
  font-weight: 400;
  color: var(--ink-3);
}
.cat-block__all {
  margin-left: auto;
}
.cat-row + .cat-row {
  margin-top: 20px;
}
.cat-row__label {
  display: inline-block;
  margin-bottom: 10px;
  font-size: 14px;
  color: var(--ink);
}
.cat-row__label:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.cat-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}
.cat-grid--5 {
  grid-template-columns: repeat(5, 1fr);
}
.cat-tile {
  display: flex;
  flex-direction: column;
  height: 100%;
  border: 1px solid var(--rule);
  border-radius: 12px;
  overflow: hidden;
  color: inherit;
  text-decoration: none;
}
.cat-tile:hover {
  border-color: var(--ink);
  text-decoration: none;
}
.cat-tile__img {
  display: block;
  aspect-ratio: 5 / 4;
  overflow: hidden;
  background: var(--putty);
}
.cat-tile__img img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 52%;
}
.cat-tile__text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 14px 14px;
}
.cat-tile__name {
  font-size: 14px;
  color: var(--ink);
}
.cat-tile:hover .cat-tile__name {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.cat-tile__blurb {
  font-family: var(--font-utility);
  font-size: 12px;
  font-weight: 400;
  color: var(--ink-3);
}
@media (prefers-reduced-motion: no-preference) {
  .cat-tile__img img {
    transition: transform 0.25s ease;
  }
  .cat-tile:hover .cat-tile__img img {
    transform: scale(1.05);
  }
}

/* Department shells */
.depts {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}
.shell {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 460px;
  border-radius: 12px;
  background: var(--shell-bg);
  border: 1px solid var(--hairline);
  box-shadow: var(--shell-shadow);
  overflow: hidden;
  color: inherit;
  text-decoration: none;
}
.shell:hover {
  text-decoration: none;
  border-color: rgba(11, 12, 14, 0.14);
}
.shell__text {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 24px 24px 0;
  max-width: 460px;
}
.shell__title {
  display: block;
  margin: -6px 0 4px -6px; /* the logo files carry a little built-in padding */
}
.shell__logo {
  display: block;
  width: auto;
  height: auto;
  max-width: min(280px, 100%);
  max-height: 72px;
}
.shell__desc {
  font-size: 14px;
  line-height: 1.6;
  color: var(--ink-2);
}
.shell__more {
  font-family: var(--font-utility);
  font-size: 12px;
  font-weight: 400;
}
.shell--casa-sanitro .shell__more {
  color: var(--sanitro);
}
.shell--electrowe .shell__more {
  color: var(--electrowe);
}
.shell__scene {
  position: relative;
  flex: 1;
  margin-top: 24px;
  mask-image: linear-gradient(#000 60%, transparent);
  -webkit-mask-image: linear-gradient(#000 60%, transparent);
}
.shell--casa-sanitro .shell__scene {
  background: radial-gradient(60% 70% at 50% 60%, rgba(0, 0, 0, 0.05), transparent 70%);
}
.shell--electrowe .shell__scene {
  background: radial-gradient(60% 70% at 50% 60%, rgba(0, 0, 0, 0.05), transparent 70%);
}
.scene-img {
  position: absolute;
  width: 34%;
  height: auto;
  border-radius: 12px;
  border: 1px solid var(--hairline);
  box-shadow: 0 18px 36px rgba(15, 16, 20, 0.14);
}
.scene-img--0 {
  left: 8%;
  top: 22%;
  transform: rotate(-5deg);
}
.scene-img--1 {
  left: 33%;
  top: 6%;
  z-index: 1;
  width: 36%;
}
.scene-img--2 {
  right: 8%;
  top: 24%;
  transform: rotate(5deg);
}

/* Collections */
.projects {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.project {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 6px 6px 20px;
  border-radius: 12px;
  background: var(--shell-bg);
  border: 1px solid var(--hairline);
  box-shadow: var(--shell-shadow);
  color: inherit;
  text-decoration: none;
}
.project:hover {
  text-decoration: none;
  border-color: rgba(11, 12, 14, 0.16);
}
.project__img {
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 10px;
}
.project__title {
  padding: 0 12px;
  font-size: 14px;
  color: var(--ink);
}
.project__desc {
  padding: 0 12px;
  font-size: 13px;
  line-height: 1.55;
  color: var(--ink-2);
}

/* Promises: smoked glass cards */
.promises {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.glass {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  border-radius: 12px;
  background: var(--glass-bg);
  border: 1px solid var(--hairline);
  box-shadow: var(--glass-shadow);
}
.glass__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.glass__title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--ink);
}
.glass__note {
  font-family: var(--font-utility);
  font-size: 12px;
  font-weight: 400;
  color: var(--ink-3);
}
.glass__text {
  font-size: 14px;
  line-height: 1.6;
  color: var(--ink-2);
}

/* Final call */
.final {
  padding-top: 160px;
  max-width: 560px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.final__title {
  text-wrap: balance;
  font-size: 32px;
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.025em;
  color: var(--ink);
}
.final__sub {
  font-size: 16px;
  line-height: 1.6;
  color: var(--ink-3);
  margin-bottom: 16px;
}

@media (max-width: 1024px) {
  .projects,
  .promises {
    grid-template-columns: repeat(2, 1fr);
  }
  .cat-grid,
  .cat-grid--5 {
    grid-template-columns: repeat(3, 1fr);
  }
  .depts {
    gap: 16px;
  }
}
@media (max-width: 860px) {
  .hero {
    padding-top: 64px;
  }
  .hero__title {
    font-size: 40px;
  }
  .depts {
    grid-template-columns: 1fr;
  }
  .shell {
    min-height: 400px;
  }
  .chapter {
    padding-top: 88px;
  }
  .chapter--tight {
    padding-top: 72px;
  }
  .frame__window {
    padding: 16px;
  }
}
@media (max-width: 560px) {
  .projects,
  .promises {
    grid-template-columns: 1fr;
  }
  .cat-grid,
  .cat-grid--5 {
    grid-template-columns: repeat(2, 1fr);
  }
  .cat-block {
    padding: 16px;
  }
  .cat-block__all {
    margin-left: 0;
  }
}
</style>
