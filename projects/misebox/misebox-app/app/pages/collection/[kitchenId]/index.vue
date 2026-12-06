<!-- projects/misebox/misebox-app/app/pages/collection/[kitchenId]/index.vue -->
<template>
  <UContainer as="main">
    <template v-if="collection && !error">
      <UPageHeader title="Collection" :description="collection.kitchenName" />
      <UPageGrid>
        <UPageCard v-for="menu in collection.menus" :key="menu.id" :title="menu.name" :to="menuPath(menu.id)" />
      </UPageGrid>
    </template>
    <UEmpty v-else-if="error" title="Collection unavailable" />
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path })
const kitchen = encodeURIComponent(String(useRoute().params.kitchenId))
const { data: collection, error } = await useFetch(`/api/public-collection/${kitchen}`, {
  cache: 'no-store',
  retry: 0,
})

if (import.meta.server) {
  useResponseHeader('Cache-Control').value = 'no-store'
  const event = useRequestEvent()
  if (event && error.value) setResponseStatus(event, error.value.statusCode ?? 503)
}
useHead({ title: computed(() => collection.value?.kitchenName ? `Collection · ${collection.value.kitchenName}` : 'Collection unavailable') })

function menuPath(id: string) {
  return `/collection/${kitchen}/menus/${encodeURIComponent(id)}`
}
</script>
