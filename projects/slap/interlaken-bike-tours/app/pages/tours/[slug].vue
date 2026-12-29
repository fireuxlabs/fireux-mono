<!-- projects/slap/interlaken-bike-tours/app/pages/tours/[slug].vue -->
<template>
  <ToursDetail v-if="tour" :tour="tour" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })
import { tours } from '~/content/tours'
import { pageSeo } from '~/content/seo'
const route = useRoute()
const slug = computed(() => 'slug' in route.params ? route.params.slug : undefined)
const tour = computed(() => tours.find((item) => item.slug === slug.value))
if (!tour.value)
  throw createError({ statusCode: 404, statusMessage: 'Tour not found' })
useSeoMeta({
  title: () =>
    tour.value ? pageSeo(`/tours/${tour.value.slug}`).title : 'Tour not found',
  description: () =>
    tour.value ? pageSeo(`/tours/${tour.value.slug}`).description : undefined,
  ogImage: () => tour.value?.image,
})
</script>
