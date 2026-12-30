<!-- packages/extensions/fireux-businesses/app/pages/businesses/index.vue -->
<template>
  <UContainer>
    <UPageHeader title="Businesses" class="record-heading" />
    <UPageBody>
      <BusinessCollection />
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
