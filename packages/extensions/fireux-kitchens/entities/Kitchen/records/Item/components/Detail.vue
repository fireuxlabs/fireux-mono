<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Detail.vue -->
<template>
  <div class="workspace-page">
    <UBreadcrumb :items="[{ label: 'Items', to: '/workspace/items', icon: 'i-lucide-arrow-left' }, { label: 'Item Detail' }]" />
    <UAlert v-if="error" color="error" title="Could not load Item">
      <template #actions><UButton label="Try again" color="neutral" @click="refresh()" /></template>
    </UAlert>
    <KitchenItemProfile v-else-if="item" :key="scopeKey" :item="item" :editing="editing">
      <KitchenItemForm v-if="editing" :item="item" label="Save Item" :submit="update" @close="editing = false" />
      <UButton v-else label="Edit Item" icon="i-lucide-pencil" color="neutral" size="xl" @click="editing = true" />
    </KitchenItemProfile>
    <UProgress v-else aria-label="Loading Item" />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ itemId?: string }>()
const { kitchenId } = useKitchenWorkspace()
const { data: item, error, refresh, scopeKey, update } = useKitchenItem(kitchenId).detail(() => props.itemId)
const editing = ref(false)
watch(scopeKey, () => { editing.value = false })
</script>
