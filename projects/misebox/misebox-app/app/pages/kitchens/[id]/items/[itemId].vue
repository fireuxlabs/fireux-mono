<template>
  <UPage>
    <UPageHeader :as="{ title: 'h2' }" title="Item">
      <template #links>
        <UButton :to="`/kitchens/${encodeURIComponent(id)}/items`" label="Back to items" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <ItemDetail :kitchen-id="id" :item-id="itemId" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path })

const route = useRoute()
const id = String(route.params.id)
const itemId = String(route.params.itemId)
</script>
