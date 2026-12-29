<!-- projects/bringli/bringli-app/app/pages/pricing/index.vue -->
<template>
  <AppPricingCatalogue :tiers="tiers" />
</template>

<script setup lang="ts">
import AppPricingCatalogue from 'fireux-app/runtime/app/components/Pricing/Catalogue.vue'

const { tiers } = useBringliPricing()

definePageMeta({
  layout: 'landing',
  nav: {
    key: 'pricing',
    label: 'Pricing',
    icon: 'i-lucide-badge-dollar-sign',
    order: 80,
    position: 'bottom',
    desktop: true,
    mobile: true,
    menus: ['landing'],
  },
})
useSeoMeta({
  title: 'Pricing · Bringli',
  description:
    'Bringli pricing for the Supply Workspace, managed service, and your own App.',
})
</script>
