<!-- projects/slap/swiss-alpine-guides/app/pages/activities/index.vue -->
<template>
  <div id="content">
    <ActivitiesHero
      title="Mountain activities"
      description="Explore all summer and winter activities, mountain courses and private group programmes from Interlaken."
      :image="activities.find((item) => item.slug === 'mountaineering')?.image"
      kicker="Summer · Winter · Courses"
      anchor="#activities"
      action-label="Explore activities"
      :breadcrumbs="[
        { label: 'Home', to: '/' },
        { label: 'Mountain activities' },
      ]"
    /><ActivitiesCollection season="" title="All activities" joined />
  </div>
</template>
<script setup lang="ts">
import { activities } from '~/content/activities'
definePageMeta({ layout: 'landing', colorMode: 'light' })
useAlpinePage({
  title: 'Mountain activities | Swiss Alpine Guides, Interlaken',
  description:
    'Explore all summer and winter activities, mountain courses and private group programmes from Interlaken.',
  path: '/activities',
  items: activities
    .map((item) => ({ name: item.name, path: item.path })),
})
</script>
