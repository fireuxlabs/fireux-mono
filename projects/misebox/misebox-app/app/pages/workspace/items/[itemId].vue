<!-- projects/misebox/misebox-app/app/pages/workspace/items/[itemId].vue -->
<template>
  <WorkspaceKitchen v-slot="{ kitchenId, workspaceTo }">
    <KitchenItemWorkspaceDetail
      :key="itemId"
      :kitchen-id="kitchenId"
      :id="itemId"
      :back-to="workspaceTo('/workspace/items')"
    />
  </WorkspaceKitchen>
</template>

<script setup lang="ts">
definePageMeta({ props: true })
defineProps<{ itemId: string }>()
</script>
