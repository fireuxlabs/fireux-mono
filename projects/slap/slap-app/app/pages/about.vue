<!-- projects/slap/slap-app/app/pages/about.vue -->
<template>
  <div>
    <UPageHero
      :headline="appMeta.about.label"
      :title="appMeta.about.tagline"
      :description="appMeta.about.description"
      :links="[
        { label: 'Get started', to: '/get-started' },
        { label: 'Compare plans', to: '/pricing', color: 'neutral', variant: 'outline' },
      ]"
    />
    <UPageSection title="About Slap" :description="appMeta.about.supportingCopy">
      <UPageGrid>
        <UPageCard
          v-for="item in appMeta.heroPanelItems"
          :key="item.title"
          :icon="item.icon"
          :title="item.title"
          :description="item.description"
        />
      </UPageGrid>
      <UPageList>
        <UPageFeature
          v-for="tick in appMeta.about.ticks"
          :key="tick"
          icon="i-lucide-check"
          :title="tick"
        />
      </UPageList>
    </UPageSection>
  </div>
</template>

<script setup lang="ts">
import { appMeta } from '../meta'

definePageMeta({
  layout: 'landing',
  nav: {
    key: 'about',
    label: 'About',
    icon: 'i-lucide-info',
    order: 20,
    desktop: true,
    mobile: true,
    menus: ['landing'],
  },
})

useSeoMeta({
  title: appMeta.seoAbout.title,
  description: appMeta.seoAbout.description,
})
</script>
