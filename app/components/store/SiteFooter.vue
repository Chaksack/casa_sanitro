<script setup lang="ts">
import type { Department } from '~/utils/departments'

const { region } = useRegion()
const year = new Date().getFullYear()
const [casaSanitro, electrowe] = DEPARTMENTS as [Department, Department]
const columns = [
  {
    title: 'Casa Sanitro',
    department: casaSanitro,
    links: [{ to: casaSanitro.to, label: 'Shop Casa Sanitro' }, ...casaSanitro.sections.map((s) => ({ to: s.to, label: s.label })), { to: '/collections/trade-essentials', label: 'Trade Essentials' }, { to: '/about#trade', label: 'Trade accounts' }],
  },
  {
    title: 'Electrowe',
    department: electrowe,
    links: [{ to: electrowe.to, label: 'Shop Electrowe' }, ...electrowe.nav.slice(0, 3), { to: '/collections/stay-powered', label: 'Stay Powered' }],
  },
  { title: 'Help', links: [{ to: '/account', label: 'Your account' }, { to: '/order/lookup', label: 'Find an order' }, { to: '/about#delivery', label: 'Delivery' }, { to: '/about#returns', label: 'Returns & warranty' }] },
  { title: 'Parwani', links: [{ to: '/about', label: 'About us' }, { to: '/about#installation', label: 'Installation' }, { to: '/about#visit', label: 'Visit us' }, { to: '/about#contact', label: 'Contact' }] },
]
</script>

<template>
  <footer class="site-footer">
    <div class="veil">
      <div class="site-footer__inner">
        <div class="footer-brand">
          <NuxtLink to="/" class="wordmark"><img src="/images/parwani.svg" alt="Parwani" width="130" height="40" loading="lazy"></NuxtLink>
          <p class="footer-brand__text">One store, two departments: Casa Sanitro for plumbing and electrical, Electrowe for electronics and appliances.</p>
          <p class="footer-brand__note">Trade counter in Tema, showroom in Osu</p>
        </div>
        <nav v-for="c in columns" :key="c.title" class="footer-col" :aria-label="c.title">
          <p class="footer-col__title">
            <img v-if="c.department" :src="c.department.logo.src" :alt="c.title" :width="c.department.logo.width" :height="c.department.logo.height" loading="lazy" class="footer-col__logo">
            <template v-else>{{ c.title }}</template>
          </p>
          <ul>
            <li v-for="l in c.links" :key="l.to"><NuxtLink :to="l.to">{{ l.label }}</NuxtLink></li>
          </ul>
        </nav>
      </div>
      <div class="legal">
        <span>© {{ year }} Parwani</span>
        <span v-if="region">{{ region.name }}, {{ region.currencyCode }}</span>
        <span class="spacer" />
        <NuxtLink to="/about#terms">Terms</NuxtLink>
        <NuxtLink to="/about#privacy">Privacy</NuxtLink>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  margin-top: 140px;
  overflow: hidden;
}
.veil {
  position: relative;
  background: #ffffff;
  border-top: 1px solid var(--rule);
  box-shadow: 0 -4px 14px 0 rgba(15, 16, 20, 0.04);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}
.site-footer__inner {
  max-width: 1064px;
  margin: 0 auto;
  padding: 96px 24px 64px;
  display: grid;
  grid-template-columns: 1.6fr repeat(4, minmax(130px, 1fr));
  gap: 32px;
}
.footer-brand {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 300px;
}
.wordmark {
  display: inline-block;
  align-self: flex-start;
  margin-left: -4px;
}
.wordmark img {
  display: block;
  width: 130px;
  height: auto;
}
.footer-brand__text {
  color: var(--ink-2);
  font-size: 14px;
  line-height: 1.6;
}
.footer-brand__note {
  font-family: var(--font-utility);
  font-size: 12px;
  font-weight: 400;
  color: var(--ink-3);
}
.footer-col__title {
  /* Tall enough for the department logos, so text headings line up with them. */
  min-height: 40px;
  display: flex;
  align-items: flex-end;
  font-size: 14px;
  color: var(--ink);
}
.footer-col__logo {
  display: block;
  width: auto;
  height: auto;
  max-height: 40px;
  max-width: 100%;
  margin-left: -4px; /* the logo files carry a little built-in padding */
}
.footer-col ul {
  list-style: none;
  margin: 18px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.footer-col a {
  color: var(--ink-2);
  font-size: 14px;
}
.footer-col a:hover {
  color: var(--ink);
  text-decoration: none;
}
.legal {
  max-width: 1064px;
  margin: 0 auto;
  padding: 20px 24px 32px;
  border-top: 1px solid var(--rule);
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  font-family: var(--font-utility);
  font-size: 12px;
  font-weight: 400;
  color: var(--ink-3);
}
.legal a {
  color: var(--ink-3);
}
.legal a:hover {
  color: var(--ink);
  text-decoration: none;
}
@media (max-width: 900px) {
  .site-footer__inner {
    grid-template-columns: repeat(2, 1fr);
    padding-top: 64px;
  }
  .footer-brand {
    grid-column: 1 / -1;
  }
}
</style>
