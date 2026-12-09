<script setup lang="ts">
useSeoMeta({ title: 'About · Parwani', description: 'Parwani is one store with two departments: Casa Sanitro for plumbing and electrical supplies, and Electrowe for electronics and appliances.' })
</script>

<template>
  <article class="about">
    <header class="about__head">
      <p class="eyebrow">About</p>
      <h1 class="display">
        Parwani
        <span class="heading-second">one store, two departments.</span>
      </h1>
    </header>
    <section v-for="d in DEPARTMENTS" :id="d.handle" :key="d.handle" class="about__section about__dept" :class="`about__dept--${d.handle}`">
      <h2 class="lead about__dept-title">
        <StoreDeptMark :department="d" :size="28" />
        {{ d.name }}
        <span class="muted">· {{ d.short }}</span>
      </h2>
      <p>{{ d.description }} <NuxtLink :to="d.to">Shop {{ d.name }}</NuxtLink>.</p>
    </section>
    <section id="trade" class="about__section">
      <h2 class="lead">Trade accounts</h2>
      <p>Plumbers, electricians, contractors and facilities teams can open a trade account for volume pricing across both departments, materials held for collection at the Casa Sanitro trade counter in Tema, delivery to site and monthly credit terms once approved. Send us a materials list and we will quote it the same working day.</p>
    </section>
    <section id="installation" class="about__section">
      <h2 class="lead">Installation</h2>
      <p>We can arrange a vetted plumber, electrician or appliance technician to install what you buy, from a basin mixer or a new consumer unit to a split air conditioner. Call us after you order and we will book a visit.</p>
    </section>
    <section id="visit" class="about__section">
      <h2 class="lead">Visit us</h2>
      <p>Casa Sanitro trade counter: Community 2, Harbour Road, Tema, Monday to Saturday 7:00–18:00. Electrowe showroom: 14 Oxford Street, Osu, Accra, Monday to Saturday 9:00–19:00. Orders from either department can be collected at either location.</p>
    </section>
    <section id="delivery" class="about__section">
      <h2 class="lead">Delivery</h2>
      <p>Orders ship from our Tema warehouse, and one order can hold products from both departments. Standard delivery in Ghana takes 2–4 working days; express in Accra and Tema arrives same or next day; or pick up from the Osu showroom. Large appliances are delivered by our own van and carried to the room of your choice. International orders ship with DHL in 7–12 working days.</p>
    </section>
    <section id="returns" class="about__section">
      <h2 class="lead">Returns and warranty</h2>
      <p>Return unused items in their original packaging within 14 days for a refund to your original payment method. Cut cable, cut pipe and gift cards can't be returned. Appliances and electronics carry the manufacturer's warranty, and we handle warranty claims for you.</p>
    </section>
    <section id="contact" class="about__section">
      <h2 class="lead">Contact</h2>
      <p>+233 30 200 0222 · Tema trade counter and Osu showroom (see Visit us above)</p>
    </section>
    <section id="terms" class="about__section">
      <h2 class="lead">Terms</h2>
      <p>Prices include VAT where shown. Orders are confirmed once payment is authorised or, for cash on delivery, once we've called to confirm.</p>
    </section>
    <section id="privacy" class="about__section">
      <h2 class="lead">Privacy</h2>
      <p>We store your name, contact details and order history to fulfil orders. Card details are handled by Paystack or Stripe and never reach our servers.</p>
    </section>
  </article>
</template>

<style scoped>
.about {
  max-width: 760px;
  padding: 56px 0 0;
  display: flex;
  flex-direction: column;
  gap: 40px;
}
.about__head {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.about__head .display {
  display: flex;
  flex-direction: column;
}
.about__section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 24px;
  border-top: 1px solid var(--rule);
}
.about__dept-title {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.about__section p {
  color: var(--ink-2);
}
@media (max-width: 860px) {
  .display {
    font-size: 44px;
  }
}
</style>
