<!-- projects/werkbox/werkbox-app/app/components/Landing/Index.vue -->
<template>
  <UPage>
    <UPageHeader :title="metaContent.copy.headline" :headline="metaContent.copy.big_personality"
      description="Explore cleaning work and see how direct hiring works for small businesses.">
      <template #links>
        <UButton to="/categories/cleaning">Explore cleaning</UButton>
        <UButton to="/pricing" variant="outline">View plans</UButton>
      </template>
    </UPageHeader>
    <UPageBody>
      <LandingHeroPreview />
      <UPageGrid>
        <UPageCard v-for="surface in surfaceItems" :key="surface.id" :title="surface.title"
          :icon="surface.icon" :description="surface.description" />
      </UPageGrid>
      <p>Job listings, profiles and applications are unavailable in this preview.</p>
      <EmployerValue />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { metaContent } from '../../meta'
import { surfaceItems } from '../../content/landing'
import EmployerValue from './EmployerValue.vue'
</script>
