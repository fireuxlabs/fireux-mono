<!-- projects/misebox/misebox-app/app/pages/workspace/items/[itemId].vue -->
<template>
  <WorkspaceKitchen v-slot="{ kitchenId }">
    <KitchenItemWorkspaceDetail
      :key="itemId"
      :kitchen-id="kitchenId"
      :id="itemId"
      :menu-to="workspaceMenuLink"
      back-to="/workspace/items"
    />
  </WorkspaceKitchen>
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ itemId: string }>()
</script>
