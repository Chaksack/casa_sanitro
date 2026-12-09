<script setup lang="ts">
const route = useRoute()
const term = computed(() => (typeof route.query.q === 'string' ? route.query.q.trim() : ''))
useSeoMeta({
  title: () => (term.value ? `“${term.value}” · Parwani` : 'Shop · Parwani'),
  description: 'Everything at Parwani: plumbing and electrical from Casa Sanitro, electronics and appliances from Electrowe.',
  robots: () => (term.value ? 'noindex' : undefined),
})
</script>

<template>
  <StoreListing
    :title="term ? `Results for “${term}”` : 'Shop'"
    :description="term ? 'Products matching your search across Casa Sanitro and Electrowe.' : 'Both departments, Casa Sanitro and Electrowe, in stock and shipping from Tema.'"
    :crumbs="term ? [{ label: 'Shop', to: '/shop' }, { label: 'Search' }] : [{ label: 'Shop' }]"
  />
</template>
