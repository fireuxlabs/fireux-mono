<!-- projects/slap/swiss-alpine-guides/app/pages/winter.vue -->
<template>
  <div id="content">
    <ActivitiesHero
      title="Winter mountain activities"
      description="Heliskiing, ski guides, freeride, snowshoe trekking, waterfall ice climbing, ski touring and avalanche courses."
      :image="
        activities.find((item) => item.slug === 'snowshoe-trekking')?.image
      "
      kicker="Winter"
      anchor="#activities"
      action-label="Explore activities"
      :breadcrumbs="[
        { label: 'Home', to: '/' },
        { label: 'Winter mountain activities' },
      ]"
    /><ActivitiesCollection season="Winter" title="Winter activities" joined />
  </div>
</template>
<script setup lang="ts">
import { activities } from '~/content/activities'
definePageMeta({ layout: 'landing', colorMode: 'light' })
useAlpinePage({
  title: 'Winter mountain activities | Swiss Alpine Guides, Interlaken',
  description:
    'Heliskiing, ski guides, freeride, snowshoe trekking, waterfall ice climbing, ski touring and avalanche courses.',
  path: '/winter',
  items: activities
    .filter((item) => item.seasons.includes('Winter'))
    .map((item) => ({ name: item.name, path: item.path })),
})
</script>
