<!-- projects/fireux/find-my-seo-app/app/pages/about.vue -->
<template>
  <UPage>
    <UPageHeader title="About Find My SEO" />
    <UPageBody>
      <p>Find My SEO helps businesses evaluate the experience and evidence behind an SEO proposal.</p>
      <UPageGrid>
        <UPageCard v-for="topic in metaContent.solutions" :key="topic.slug"
          :title="topic.title" :description="topic.description" :icon="topic.icon" />
      </UPageGrid>
      <div><UButton to="/get-started">Compare specialists</UButton></div>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { metaContent } from '../meta'
import { useSeoMeta } from '#imports'

definePageMeta({
  layout: 'landing',
  nav: {
    key: 'about',
    label: 'About',
    icon: 'i-lucide-info',
    order: 25,
    position: 'bottom',
    desktop: true,
    mobile: true,
    menus: ['landing'],
  },
})

useSeoMeta({
  title: 'About - Find My SEO',
  description: 'Find My SEO helps people discover SEO professionals.',
})
</script>
