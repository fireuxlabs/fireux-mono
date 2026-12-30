<!-- projects/buenohost/buenohost-app/app/pages/properties/index.vue -->
<template>
  <UContainer>
    <UPageHeader title="Properties" class="record-heading" />
    <UPageBody>
      <PropertyCollection />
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
