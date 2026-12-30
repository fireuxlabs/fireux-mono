<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/items/[itemId].vue -->
<template>
  <UContainer>
    <KitchenItemDetail :kitchen-id="id" :id="itemId" />
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path, props: true })
defineProps<{ id: string; itemId: string }>()

if (import.meta.server) {
  useResponseHeader('Cache-Control').value = 'private, no-store'
  const { firebaseClient } = useRuntimeConfig().public
  if (firebaseClient) firebaseClient.anonymous = false
}
</script>
