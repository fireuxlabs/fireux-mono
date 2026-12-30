<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/items/[itemId].vue -->
<template>
  <UContainer class="record-detail">
    <UButton :to="`/kitchens/${encodeURIComponent(id)}/items`" icon="i-lucide-arrow-left" color="neutral" variant="ghost" label="Items" size="lg" />
    <KitchenItemDetail :kitchen-id="id" :id="itemId" />
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ id: string; itemId: string }>()

if (import.meta.server) {
  useResponseHeader('Cache-Control').value = 'private, no-store'
  const { firebaseClient } = useRuntimeConfig().public
  if (firebaseClient) firebaseClient.anonymous = false
}
</script>
