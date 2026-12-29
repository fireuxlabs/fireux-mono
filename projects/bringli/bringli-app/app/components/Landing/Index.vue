<!-- projects/bringli/bringli-app/app/components/Landing/Index.vue -->
<template>
  <UPage>
    <UPageHeader title="Local supply and delivery" :description="content.hero.description">
      <template #links>
        <UButton to="/get-started">Plan a rollout</UButton>
        <UButton to="/about" variant="outline">About Bringli</UButton>
      </template>
    </UPageHeader>
    <UPageBody>
      <img
        class="supply-preview"
        src="/img/landing/supply-operations-hero-v1.png"
        alt="A local producer and delivery coordinator preparing a supply handoff"
      />
      <UPageGrid>
        <UPageCard v-for="surface in surfaceItems" :key="surface.id" :title="surface.title"
          :icon="surface.icon" :description="surface.description" />
      </UPageGrid>
      <p>The directory, supplier workspace and ordering are unavailable in this preview.</p>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { content, surfaceItems } from '../../content/landing'
</script>

<style scoped>
.supply-preview {
  inline-size: 100%;
  border-radius: var(--ui-radius);
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: 55% center;
}
</style>
