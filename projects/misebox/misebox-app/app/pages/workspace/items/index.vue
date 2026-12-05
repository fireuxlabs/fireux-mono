<!-- projects/misebox/misebox-app/app/pages/workspace/items/index.vue -->
<template>
  <KitchenItemCollection :items="data?.rows" :base-path="route.path" />
</template>

<script setup lang="ts">
definePageMeta({ layout: 'workspace' })
const route = useRoute()
const { capabilities } = useKitchenWorkspace(useWorkspaceKitchenId(route))
const { data } = capabilities.items.collection()
</script>
