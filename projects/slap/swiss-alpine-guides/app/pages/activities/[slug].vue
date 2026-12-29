<!-- projects/slap/swiss-alpine-guides/app/pages/activities/[slug].vue -->
<template><ActivitiesDetail v-if="activity" :activity="activity" /></template>
<script setup lang="ts">
import { activities, activityMetadata } from '~/content/activities'
definePageMeta({ layout: 'landing', colorMode: 'light', validate: route => { const slug = 'slug' in route.params ? route.params.slug : undefined; return activities.some(item => item.slug === slug) } })
const route = useRoute()
const slug = computed(() => route.params.slug)
const activity = computed(() => activities.find(item => item.slug === slug.value))
useAlpinePage(() => {
  const item = activity.value
  return {
    title: item ? activityMetadata(item).title : 'Activity not found',
    description: item?.summary,
    path: item?.path,
    image: item?.image,
    service: item && !item.legacy ? { name: item.name, description: item.summary, path: item.path } : undefined,
  }
})
</script>
