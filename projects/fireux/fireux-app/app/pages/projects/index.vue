<!-- projects/fireux/fireux-app/app/pages/projects/index.vue -->
<template>
  <UContainer>
    <UPageHeader title="Projects" class="record-heading" />
    <UPageBody>
      <ProjectCollection />
    </UPageBody>
  </UContainer>
</template>

<script setup lang="ts">
if (import.meta.server) {
  useResponseHeader('Cache-Control').value = 'private, no-store'
  const { firebaseClient } = useRuntimeConfig().public
  if (firebaseClient) firebaseClient.anonymous = false
}
</script>
