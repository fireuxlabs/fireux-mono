<!-- projects/fireux/find-my-seo-app/app/pages/pricing.vue -->
<template>
  <UPage>
    <UPageHeader title="Pricing" description="No packages are available to buy here yet." />
    <UPageBody>
      <UPageCard
        title="Comparing quotes"
        description="Ask what the fee covers, which costs recur and who pays for implementation."
        to="/get-started"
      />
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
  title: 'Pricing - Find My SEO',
  description: 'How to compare SEO quotes.',
})
</script>
