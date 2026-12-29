<!-- projects/fireux/sproochli/app/pages/pricing.vue -->
<template>
  <UPage>
    <UPageHeader title="Pricing" description="Translation packages are unavailable for purchase in this preview." />
    <UPageBody>
      <UPageCard to="/menus" title="Explore the example" description="Read the same invitation in two languages." />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { useSeoMeta } from '#imports'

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
  title: 'Pricing - Sproochli',
  description:
    'Sproochli pricing for multilingual QR pages and translation products.',
})
</script>
