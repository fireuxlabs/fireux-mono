<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/menus/[menuId].vue -->
<template>
  <UContainer>
    <KitchenMenuDetail :kitchen-id="id" :id="menuId" />
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path, props: true })
defineProps<{ id: string; menuId: string }>()

if (import.meta.server) {
  useResponseHeader('Cache-Control').value = 'private, no-store'
  const { firebaseClient } = useRuntimeConfig().public
  if (firebaseClient) firebaseClient.anonymous = false
}
</script>
