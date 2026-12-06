<!-- projects/misebox/misebox-app/app/pages/menu/[kitchenId]/[menuId].vue -->
<template>
  <UContainer as="main">
    <template v-if="menu && !error">
      <UPageHeader :title="menu.name" :description="menu.description || undefined" />
      <UPageGrid v-if="menu.items.length">
        <ItemCard v-for="item in menu.items" :key="item.id" :item="item" :currency="menu.currency" />
      </UPageGrid>
      <UEmpty v-else title="No Items on this Menu yet" />
    </template>
    <UEmpty v-else-if="error" title="Menu unavailable" />
  </UContainer>
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path })
const route = useRoute()
const { data: menu, error, refresh } = await useMenu({
  public: true,
  kitchenId: String(route.params.kitchenId),
  menuId: String(route.params.menuId),
})

useResponseHeader('Cache-Control').value = 'no-store'
const event = useRequestEvent()
if (event && error.value) setResponseStatus(event, error.value.statusCode ?? 503)
useHead({ title: computed(() => menu.value?.name ?? 'Menu unavailable') })

let timer: ReturnType<typeof setInterval> | undefined
function refreshVisibleMenu() {
  if (document.visibilityState === 'visible') void refresh({ dedupe: 'defer' })
}

onMounted(() => {
  timer = setInterval(refreshVisibleMenu, 5000)
  document.addEventListener('visibilitychange', refreshVisibleMenu)
})
onUnmounted(() => {
  clearInterval(timer)
  document.removeEventListener('visibilitychange', refreshVisibleMenu)
})
</script>
