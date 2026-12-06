<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/menus/[menuId].vue -->
<template>
  <KitchenMenuEditor :id="id" :menu-id="menuId" :base-path="basePath" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', kitchenFromRoute: true, key: route => route.path })
const route = useRoute()
const id = useWorkspaceKitchenId(route)
const menuId = typeof route.params.menuId === 'string' ? route.params.menuId : undefined
const basePath = route.path.replace(/\/[^/]+\/?$/, '')
</script>
