<template>
  <NuxtLayout
    name="workspace"
    title="Kitchen workspace"
    collection-to="/"
    collection-label="Account"
    :links="links"
  >
    <KitchenDetail :id="kitchenId" />
  </NuxtLayout>
</template>

<script setup lang="ts">
const kitchenId = 'ChIJ08WSgYSjj0cRD6oE3RwUFk0'
const kitchen = `/kitchens/${kitchenId}`
const links = [
  { label: 'Overview', to: '/workspace', exact: true },
  { label: 'Items', to: `${kitchen}/items`, exact: true },
  { label: 'Menus', to: `${kitchen}/menus`, exact: true },
  { label: 'Services', to: `${kitchen}/services`, exact: true },
]
</script>
