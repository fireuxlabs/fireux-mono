<!-- projects/granite/granite-app/app/pages/portfolios/index.vue -->
<template>
  <UContainer>
    <UPageHeader title="Portfolios" class="record-heading" />
    <UPageBody>
      <PortfolioCollection />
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
