<!-- projects/fireux/ignition-menu-demo/app/pages/menus/[kitchenId]/[menuId].vue -->
<template>
  <UMain>
    <UButton to="/menus" label="All Menus" variant="link" />
    <KitchenMenuCustomer v-if="menu && !error" :menu="menu" />
    <UEmpty v-else title="Menu unavailable" description="Choose a published demonstration Menu." />
  </UMain>
</template>

<script setup lang="ts">
definePageMeta({ layout: false, props: true })
const { kitchenId, menuId } = defineProps<{ kitchenId: string; menuId: string }>()
const { data: menu, error } = await useFetch(() =>
  `/api/public-menu/${encodeURIComponent(kitchenId)}/${encodeURIComponent(menuId)}` as const)
if (import.meta.server) {
  useResponseHeader('Cache-Control').value = 'no-store'
  if (error.value) setResponseStatus(error.value.statusCode ?? 503)
}
useHead(() => ({ title: menu.value ? `${menu.value.name} · ${menu.value.kitchen}` : 'Menu unavailable' }))
</script>
