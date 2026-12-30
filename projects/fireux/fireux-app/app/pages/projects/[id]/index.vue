<!-- projects/fireux/fireux-app/app/pages/projects/[id]/index.vue -->
<template>
  <UContainer class="record-detail">
    <UButton to="/projects" icon="i-lucide-arrow-left" color="neutral" variant="ghost" label="Projects" size="lg" />
    <ProjectDetail :id="id" />
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ id: string }>()

if (import.meta.server) {
  useResponseHeader('Cache-Control').value = 'private, no-store'
  const { firebaseClient } = useRuntimeConfig().public
  if (firebaseClient) firebaseClient.anonymous = false
}
</script>
