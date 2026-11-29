<template>
  <NuxtLayout
    name="workspace"
    title="Kitchen workspace"
    collection-to="/workspace"
    collection-label="My kitchens"
    :links="links"
  >
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup lang="ts">
const route = useRoute()
const links = computed(() => {
  const overview = `/kitchens/${encodeURIComponent(String(route.params.id))}`
  return [
    { label: 'Overview', to: overview, exact: true },
    { label: 'Items', to: `${overview}/items`, exact: true },
    { label: 'Menus', to: `${overview}/menus`, exact: true },
    { label: 'Services', to: `${overview}/services`, exact: true },
  ]
})
</script>
