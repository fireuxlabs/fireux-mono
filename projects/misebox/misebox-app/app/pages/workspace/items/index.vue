<!-- projects/misebox/misebox-app/app/pages/workspace/items/index.vue -->
<template>
  <WorkspaceItemCollection :kitchen-id="kitchenId" :base-path="route.path" />
</template>

<script setup lang="ts">
import WorkspaceItemCollection from '~/Kitchen/components/Workspace/ItemCollection.vue'

definePageMeta({ layout: 'workspace' })
const route = useRoute()
const kitchenId = useWorkspaceKitchenId(route)
</script>
