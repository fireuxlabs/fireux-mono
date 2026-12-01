<template>
  <NuxtLayout
    name="workspace"
    app-name="Misebox"
    title="Kitchen workspace"
    collection-to="/account"
    collection-label="Account"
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
    {
      label: 'Menus',
      to: `${overview}/menus`,
      exact: true,
      active: route.name === 'kitchens-id-items' || route.name === 'kitchens-id-items-itemId' ||
        route.name === 'kitchens-id-menus',
    },
    { label: 'Services', to: `${overview}/services`, exact: true },
  ]
})
</script>
