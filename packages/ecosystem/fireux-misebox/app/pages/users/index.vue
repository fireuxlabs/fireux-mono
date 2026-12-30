<!-- packages/ecosystem/fireux-misebox/app/pages/users/index.vue -->
<template>
  <UContainer>
    <UPageHeader title="Users" class="record-heading" />
    <UPageBody>
      <AppUserCollection />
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
