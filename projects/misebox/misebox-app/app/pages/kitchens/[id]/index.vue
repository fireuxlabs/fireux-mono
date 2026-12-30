<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/index.vue -->
<template>
  <UContainer class="record-detail">
    <UButton to="/kitchens" icon="i-lucide-arrow-left" color="neutral" variant="ghost" label="Kitchens" size="lg" />
    <KitchenDetail :id="id" />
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
