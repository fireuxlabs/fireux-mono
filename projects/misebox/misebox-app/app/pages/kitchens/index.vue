<!-- projects/misebox/misebox-app/app/pages/kitchens/index.vue -->
<template>
  <UContainer>
    <UPageHeader title="Kitchens" class="record-heading" />
    <UPageBody>
      <KitchenCollection />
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
