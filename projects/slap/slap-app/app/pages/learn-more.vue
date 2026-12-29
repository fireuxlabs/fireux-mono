<!-- projects/slap/slap-app/app/pages/learn-more.vue -->
<template>
  <UPageHero
    headline="Slap Guide"
    title="Learn More"
    description="Slap brings drops, stories and galleries together on a branded storefront."
    :links="[
      { label: 'About', to: '/about' },
      { label: 'Pricing', to: '/pricing', color: 'neutral', variant: 'outline' },
      { label: 'Get started', to: '/get-started', color: 'neutral', variant: 'ghost' },
    ]"
  />
</template>

<script setup lang="ts">
definePageMeta({
  layout: 'landing',
  name: 'SlapLearnMorePage',
})

useSeoMeta({
  title: 'Learn More · Slap',
  description: 'Guide to the Slap lifestyle-commerce ecosystem.',
})
</script>
