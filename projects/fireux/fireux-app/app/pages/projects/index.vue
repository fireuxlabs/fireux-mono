<template>
  <UContainer class="workspace-collection">
    <UPageHeader title="Projects" />
    <nav aria-label="Account">
      <UButton to="/" label="Account" color="neutral" variant="outline" />
    </nav>
    <ProjectCollection :creation-enabled="creationEnabled" :project-to="projectTo" />
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const creationEnabled = import.meta.dev && Boolean(useRuntimeConfig().public.firebaseAuth.emulatorUrl)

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
