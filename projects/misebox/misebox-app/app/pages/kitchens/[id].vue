<template>
  <LayoutsWorkspacePage app-name="Misebox" title="Kitchen workspace" :links="links">
    <template #actions>
      <UButton to="/account" label="Account" color="neutral" variant="outline" />
    </template>

    <NuxtPage />
  </LayoutsWorkspacePage>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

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
