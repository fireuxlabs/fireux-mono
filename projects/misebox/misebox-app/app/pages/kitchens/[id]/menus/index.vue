<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/menus/index.vue -->
<template>
  <UContainer>
    <UPageHeader title="Menus" />
    <UPageBody>
      <KitchenMenuCollection :kitchen-id="id" />
    </UPageBody>
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path, props: true })
defineProps<{ id: string }>()

if (import.meta.server) {
  useResponseHeader('Cache-Control').value = 'private, no-store'
  const { firebaseClient } = useRuntimeConfig().public
  if (firebaseClient) firebaseClient.anonymous = false
}
</script>
