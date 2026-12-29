<!-- projects/slap/slap-app/app/pages/get-started.vue -->
<template>
  <div>
    <UPageHero
      :headline="hero.eyebrow"
      :title="hero.title"
      :description="hero.description"
      :links="[hero.primaryAction, { ...hero.secondaryAction, color: 'neutral', variant: 'outline' }]"
    />
    <UPageSection title="Getting started">
      <UPageGrid>
        <UPageCard
          v-for="step in appMeta.getStarted.steps"
          :key="step.title"
          :title="step.title"
          :description="step.copy"
        >
          <template #leading><UBadge :label="step.badge" variant="soft" /></template>
        </UPageCard>
      </UPageGrid>
    </UPageSection>
  </div>
</template>

<script setup lang="ts">
import { appMeta } from '../meta'

const { hero } = appMeta.getStarted

definePageMeta({
  layout: 'landing',
  nav: {
    key: 'get-started',
    label: 'Get Started',
    icon: 'i-lucide-rocket',
    order: 10,
    position: 'bottom',
    desktop: true,
    mobile: true,
    menus: ['landing'],
  },
})

useSeoMeta({
  title: appMeta.seoGetStarted.title,
  description: appMeta.seoGetStarted.description,
})
</script>
