<!-- projects/misebox/misebox-app/app/pages/menu/[kitchenId]/[menuId].vue -->
<template>
  <UMain>
    <KitchenMenuCustomer v-if="menu && !error" :menu="menu" :menu-id="String(route.params.menuId)" />
    <UEmpty v-else title="Menu unavailable" description="Please ask the venue for its current Menu." />
  </UMain>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })
const route = useRoute()
const { data: menu, error } = await useFetch(() =>
  `/api/public-menu/${encodeURIComponent(String(route.params.kitchenId))}/${encodeURIComponent(String(route.params.menuId))}` as const)
if (import.meta.server) {
  useResponseHeader('Cache-Control').value = 'no-store'
  if (error.value) setResponseStatus(error.value.statusCode ?? 503)
}
useHead(() => ({ title: menu.value ? `${menu.value.name} · ${menu.value.kitchen}` : 'Menu unavailable' }))
</script>
