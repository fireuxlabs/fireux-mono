<!-- projects/slap/interlaken-bike-tours/app/pages/destinations/index.vue -->
<template>
  <UPage>
    <UPageHeader
      title="Cycling destinations"
      description="Explore destinations on our existing rides, or ask about a custom trip in Bern or Lausanne. Custom routes and availability are confirmed directly with your guide."
    />
    <UPageBody><DestinationsCollection /></UPageBody>
  </UPage>
</template>
<script setup lang="ts">
import { pageSeo } from '~/content/seo'
definePageMeta({
  layout: 'default',
  nav: {
    key: 'cycling-destinations',
    label: 'Destinations',
    order: 20,
    desktop: true,
    mobile: true,
  },
})
const page = pageSeo('/destinations')
useSeoMeta({
  title: page.title,
  description: page.description,
  ogImage: '/img/app/thumbnail.png',
})
</script>
