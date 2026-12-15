<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Detail.vue -->
<template>
  <UAlert v-if="error" color="error" title="Could not load Item" />
  <template v-else-if="item">
    <UPageHeader :title="item.name" :description="item.description" />
    <KitchenItemForm :key="scopeKey" :item="item" label="Save Item" :submit="update" />
  </template>
  <USkeleton v-else />
</template>

<script setup lang="ts">
const props = defineProps<{ itemId?: string }>()
const { kitchenId } = useKitchenWorkspace()
const { data: item, error, scopeKey, update } = useKitchenItem(kitchenId).detail(() => props.itemId)
</script>
