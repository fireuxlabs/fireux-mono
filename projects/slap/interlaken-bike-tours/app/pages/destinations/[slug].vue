<!-- projects/slap/interlaken-bike-tours/app/pages/destinations/[slug].vue -->
<template>
  <DestinationsDetail v-if="destination" :destination="destination" />
</template>
<script setup lang="ts">
import { pageSeo } from '~/content/seo'
import { destinations } from '~/content/destinations'
definePageMeta({ layout: 'default' })
const route = useRoute()
const destination = computed(() =>
  destinations.find(
    (item) =>
      item.slug === ('slug' in route.params ? route.params.slug : undefined)
  )
)
if (!destination.value)
  throw createError({ statusCode: 404, statusMessage: 'Destination not found' })
useSeoMeta({
  title: () =>
    destination.value
      ? pageSeo(`/destinations/${destination.value.slug}`).title
      : 'Destination not found',
  description: () => destination.value?.summary,
  ogImage: '/img/app/thumbnail.png',
})
</script>
