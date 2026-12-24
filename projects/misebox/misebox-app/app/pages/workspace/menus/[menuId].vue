<!-- projects/misebox/misebox-app/app/pages/workspace/menus/[menuId].vue -->
<template>
  <KitchenMenuDetail
    :menu-id="menuId" back-to="/workspace/menus"
    :initial-menu-item-id="typeof route.query.menuItemId === 'string' ? route.query.menuItemId : undefined"
  />
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ menuId: string }>()
const route = useRoute()
</script>
