<!-- projects/fairtrace/fairtrace-app/app/pages/clients/index.vue -->
<template>
  <UContainer>
    <UPageHeader title="Clients" class="record-heading" />
    <UPageBody>
      <ClientCollection />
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
