<!-- projects/misebox/misebox-app/app/pages/workspace/menus/[menuId].vue -->
<template>
  <WorkspaceKitchen v-slot="{ kitchenId }">
    <KitchenMenuDetail :kitchen-id="kitchenId" :id="menuId" />
  </WorkspaceKitchen>
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ menuId: string }>()
</script>
