<!-- projects/slap/swiss-alpine-guides/app/pages/heliskiing/[slug].vue -->
<template><ToursDetail v-if="page" :page="page" /></template>
<script setup lang="ts">
import { tourPages } from '~/content/tour-pages'
definePageMeta({ layout: 'landing', colorMode: 'light', validate: route => { const slug = 'slug' in route.params ? route.params.slug : undefined; return tourPages.some(page => page.slug === slug) } })
const route = useRoute()
const slug = computed(() => route.params.slug)
const page = computed(() => tourPages.find(page => page.slug === slug.value))
useAlpinePage(() => ({
  title: page.value?.title ?? 'Tour not found',
  description: page.value?.description,
  path: page.value?.path,
  image: '/img/landing/ascent-poster.webp',
  imageWidth: 864,
  imageHeight: 1536,
  service: page.value,
}))
</script>
