<!-- projects/misebox/misebox-app/app/pages/apps/index.vue -->
<template>
  <UContainer>
    <UPageHeader title="Apps" class="record-heading" />
    <UPageBody>
      <AppCollection />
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
