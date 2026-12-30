<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/items/index.vue -->
<template>
  <UContainer>
    <UPageHeader title="Items" class="record-heading" />
    <UPageBody>
      <KitchenItemCollection :kitchen-id="id" />
    </UPageBody>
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
