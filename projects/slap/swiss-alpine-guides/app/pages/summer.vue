<!-- projects/slap/swiss-alpine-guides/app/pages/summer.vue -->
<template>
  <div id="content">
    <ActivitiesHero
      title="Summer mountain activities"
      description="Via ferrata, glacier treks, climbing, alpine summits, helicopter hikes and tandem paragliding with Swiss Alpine Guides."
      :image="activities.find((item) => item.slug === 'via-ferrata')?.image"
      kicker="Summer"
      anchor="#activities"
      action-label="Explore activities"
      :breadcrumbs="[
        { label: 'Home', to: '/' },
        { label: 'Summer mountain activities' },
      ]"
    /><ActivitiesCollection season="Summer" title="Summer activities" joined />
  </div>
</template>
<script setup lang="ts">
import { activities } from '~/content/activities'
definePageMeta({ layout: 'landing', colorMode: 'light' })
useAlpinePage({
  title: 'Summer mountain activities | Swiss Alpine Guides, Interlaken',
  description:
    'Via ferrata, glacier treks, climbing, alpine summits, helicopter hikes and tandem paragliding with Swiss Alpine Guides.',
  path: '/summer',
  items: activities
    .filter((item) => item.seasons.includes('Summer'))
    .map((item) => ({ name: item.name, path: item.path })),
})
</script>
