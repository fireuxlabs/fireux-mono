<!-- projects/misebox/misebox-app/app/Kitchen/components/Workspace/ItemCollection.vue -->
<template>
  <UButton v-if="kitchen?.editingAvailable" label="Add Item" disabled />
  <KitchenItemCollection :items="data?.rows" :base-path="basePath" />
</template>

<script setup lang="ts">
const { kitchenId, basePath } = defineProps<{ kitchenId?: string; basePath: string }>()
const { data: kitchen, capabilities } = useKitchen({ id: kitchenId })
const { data } = capabilities.items.collection()
</script>
