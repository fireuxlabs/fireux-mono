<!-- projects/misebox/misebox-app/app/pages/kitchens/[id]/items/index.vue -->
<template>
  <WorkspaceItemCollection :kitchen-id="kitchenId" :base-path="route.path" />
</template>

<script setup lang="ts">
import WorkspaceItemCollection from '~/Kitchen/components/Workspace/ItemCollection.vue'

const route = useRoute()
const param = route.params.id
const kitchenId = typeof param === 'string' ? param : undefined
</script>
