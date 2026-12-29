<!-- projects/slap/swiss-alpine-guides/app/pages/courses.vue -->
<template>
  <div id="content">
    <ActivitiesHero
      title="Mountain courses"
      description="Avalanche, ski touring, rock climbing, glacier and mountaineering training from introductory days to multi-day courses."
      :image="
        activities.find((item) => item.slug === 'glacier-ice-climbing')?.image
      "
      kicker="Courses"
      anchor="#activities"
      action-label="Explore activities"
      :breadcrumbs="[{ label: 'Home', to: '/' }, { label: 'Mountain courses' }]"
    /><ActivitiesCollection
      season="Courses"
      title="Courses activities"
      joined
    />
  </div>
</template>
<script setup lang="ts">
import { activities } from '~/content/activities'
definePageMeta({ layout: 'landing', colorMode: 'light' })
useAlpinePage({
  title: 'Mountain courses | Swiss Alpine Guides, Interlaken',
  description:
    'Avalanche, ski touring, rock climbing, glacier and mountaineering training from introductory days to multi-day courses.',
  path: '/courses',
  items: activities
    .filter((item) => item.seasons.includes('Courses'))
    .map((item) => ({ name: item.name, path: item.path })),
})
</script>
