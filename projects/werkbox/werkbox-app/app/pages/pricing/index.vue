<!-- projects/werkbox/werkbox-app/app/pages/pricing/index.vue -->
<template>
  <AppPricingCatalogue :tiers="tiers" />
</template>

<script setup lang="ts">
import AppPricingCatalogue from 'fireux-app/runtime/app/components/Pricing/Catalogue.vue'

const { tiers } = useWerkboxPricing()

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
  title: 'Pricing · Werkbox',
  description:
    'Werkbox pricing for the Work Workspace, managed service, and your own App.',
})
</script>
