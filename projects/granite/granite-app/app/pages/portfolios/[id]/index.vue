<!-- projects/granite/granite-app/app/pages/portfolios/[id]/index.vue -->
<template>
  <UContainer class="record-detail">
    <UButton to="/portfolios" icon="i-lucide-arrow-left" color="neutral" variant="ghost" label="Portfolios" size="lg" />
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
