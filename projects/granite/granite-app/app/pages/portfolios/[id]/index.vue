<!-- projects/granite/granite-app/app/pages/portfolios/[id]/index.vue -->
<template>
  <UContainer>
    <UButton to="/portfolios" icon="i-lucide-arrow-left" color="neutral" variant="link" label="Portfolios" />
    <PortfolioDetail :id="id" />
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
