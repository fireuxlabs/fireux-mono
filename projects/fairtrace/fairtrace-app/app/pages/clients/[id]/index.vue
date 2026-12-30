<!-- projects/fairtrace/fairtrace-app/app/pages/clients/[id]/index.vue -->
<template>
  <UContainer class="record-detail">
    <UButton to="/clients" icon="i-lucide-arrow-left" color="neutral" variant="ghost" label="Clients" size="lg" />
    <ClientDetail :id="id" />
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
