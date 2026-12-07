<!-- projects/fireux/fireux-app/app/pages/index.vue -->
<template>
  <UContainer class="landing">
    <AppDetail />
    <EcosystemDetail />
    <nav aria-label="FireUX">
      <UButton to="/workspace" label="Workspace" color="neutral" variant="outline" />
      <UButton to="/account" label="My account" color="neutral" variant="outline" />
      <UButton to="/projects" label="My projects" color="neutral" variant="outline" />
      <UButton v-if="showLibrary" to="/docs/components" label="Components" color="neutral" variant="outline" />
    </nav>
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'default' })

const showLibrary = import.meta.dev
</script>

<style scoped>
.landing {
  display: grid;
  gap: calc(var(--spacing) * 5);
  padding-block-end: calc(var(--spacing) * 10);
}
</style>
