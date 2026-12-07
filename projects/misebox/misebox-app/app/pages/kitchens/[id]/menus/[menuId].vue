<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/menus/[menuId].vue -->
<template>
  <KitchenMenuEditor :id="id" :menu-id="menuId" :base-path="basePath" />
</template>

<script setup lang="ts">
definePageMeta({ key: route => route.path })
const route = useRoute()
const id = typeof route.params.id === 'string' ? route.params.id : undefined
const menuId = typeof route.params.menuId === 'string' ? route.params.menuId : undefined
const basePath = route.path.replace(/\/[^/]+\/?$/, '')
</script>
