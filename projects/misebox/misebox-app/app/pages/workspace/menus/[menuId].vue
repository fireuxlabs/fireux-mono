<!-- projects/misebox/misebox-app/app/pages/workspace/menus/[menuId].vue -->
<template>
  <WorkspaceKitchen v-slot="{ kitchenId }">
    <KitchenMenuWorkspaceDetail
      :key="menuId"
      :kitchen-id="kitchenId"
      :id="menuId"
      back-to="/workspace/menus"
    />
  </WorkspaceKitchen>
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ menuId: string }>()
</script>
