<!-- projects/misebox/misebox-app/app/pages/collection/[kitchenId]/menus/[menuId].vue -->
<template>
  <UContainer as="main">
    <CollectionOrderForm
      v-if="menu"
      :menu="menu"
      :kitchen-id="kitchenId"
      :menu-id="menuId"
      @refresh="refresh()"
    />
    <UEmpty v-else-if="error" title="Collection Menu unavailable" />
  </UContainer>
</template>

<script setup lang="ts">
import CollectionOrderForm from '~/components/Collection/OrderForm.vue'

definePageMeta({ key: route => route.path })
const { params } = useRoute()
const kitchenId = encodeURIComponent(String(params.kitchenId))
const menuId = encodeURIComponent(String(params.menuId))
const { data: menu, error, refresh } = await useFetch(`/api/public-collection/${kitchenId}/menus/${menuId}`, {
  cache: 'no-store',
  retry: 0,
})

if (import.meta.server) {
  useResponseHeader('Cache-Control').value = 'no-store'
  const event = useRequestEvent()
  if (event && error.value) setResponseStatus(event, error.value.statusCode ?? 503)
}
useHead({ title: computed(() => menu.value?.name ?? 'Collection Menu unavailable') })
</script>
