<!-- projects/slap/swiss-alpine-guides/app/pages/index.vue -->
<template>
  <LandingHome />
</template>

<script setup lang="ts">
import { featuredActivities } from '~/content/activities'

definePageMeta({
  layout: 'landing',
  colorMode: 'light',
})

useAlpinePage({
  title: 'Swiss Alpine Guides | Mountain Activities & Courses in Interlaken',
  description:
    'Swiss Alpine Guides summer and winter activities from Interlaken: via ferrata, glacier treks, mountaineering, heliskiing, ski guides, avalanche courses, snowshoe tours and more.',
  path: '/',
  image: '/img/landing/ascent-poster.webp',
  imageWidth: 864,
  imageHeight: 1536,
  items: featuredActivities.map((item) => ({
    name: item.name,
    path: item.path,
  })),
})
</script>
