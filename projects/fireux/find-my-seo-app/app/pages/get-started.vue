<!-- projects/fireux/find-my-seo-app/app/pages/get-started.vue -->
<template>
  <UPage>
    <UPageHeader
      title="How to compare SEO specialists"
      description="Give each candidate the same brief and ask for an example from a similar business."
    />
    <UPageBody>
      <UPageCard
        title="Define the outcome"
        description="Choose one priority, such as sales from product searches or qualified software trials. Record the starting point and the time available."
      />
      <UPageCard
        title="Check their experience"
        description="Ask which pages they changed, what they measured and how they separated their work from seasonal demand."
      />
      <UPageCard
        title="Agree on the work"
        description="Compare the proposed deliverables, who will implement them and when you will review the results."
      />
      <p>Provider listings and profile registration are unavailable in this preview.</p>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { useSeoMeta } from '#imports'

definePageMeta({
  layout: 'landing',
  nav: {
    key: 'get-started',
    label: 'Get Started',
    icon: 'i-lucide-rocket',
    order: 10,
    position: 'bottom',
    desktop: true,
    mobile: true,
    menus: ['landing'],
  },
})

useSeoMeta({
  title: 'Get Started - Find My SEO',
  description:
    'Compare proposals from SEO professionals.',
})
</script>
