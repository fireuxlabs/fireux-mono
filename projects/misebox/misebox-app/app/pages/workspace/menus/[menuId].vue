<!-- projects/misebox/misebox-app/app/pages/workspace/menus/[menuId].vue -->
<template>
  <KitchenMenuDetail :menu-id="menuId" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace', requiresKitchen: true })
const route = useRoute()
const menuId = computed(() => typeof route.params.menuId === 'string' ? route.params.menuId : undefined)
</script>
