<!-- projects/fireux/fireux-app/app/pages/projects/index.vue -->
<template>
  <UContainer class="workspace-collection">
    <UPageHeader title="Projects" />
    <nav aria-label="Account">
      <UButton to="/account" label="Account" color="neutral" variant="outline" />
    </nav>
    <ProjectCollection :project-to="projectTo" />
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

function projectTo(id: string) {
  return `/projects/${encodeURIComponent(id)}`
}
</script>

<style scoped>
.workspace-collection {
  display: grid;
  gap: calc(var(--spacing) * 5);
  padding-block-end: calc(var(--spacing) * 10);
}
</style>
