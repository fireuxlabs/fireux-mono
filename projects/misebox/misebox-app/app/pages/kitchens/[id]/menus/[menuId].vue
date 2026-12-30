<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/menus/[menuId].vue -->
<template>
  <UContainer class="record-detail">
    <UButton :to="`/kitchens/${encodeURIComponent(id)}/menus`" icon="i-lucide-arrow-left" color="neutral" variant="ghost" label="Menus" size="lg" />
    <KitchenMenuDetail :kitchen-id="id" :id="menuId" />
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ id: string; menuId: string }>()

if (import.meta.server) {
  useResponseHeader('Cache-Control').value = 'private, no-store'
  const { firebaseClient } = useRuntimeConfig().public
  if (firebaseClient) firebaseClient.anonymous = false
}
</script>
