<!-- projects/misebox/misebox-app/app/pages/workspace/menus/items/index.vue -->
<template>
  <UPage>
    <UPageHeader title="Kitchen Items" :description="kitchen?.name">
      <template #links><UButton icon="i-lucide-plus" label="New Item" @click="open = true" /></template>
    </UPageHeader>
    <UAlert v-if="error" color="error" title="Could not load Kitchen Items" />
    <UPageBody v-else-if="data">
      <UInput v-model="search" icon="i-lucide-search" placeholder="Search Items" aria-label="Search Items" />
      <UEmpty v-if="!rows.length" :title="search ? 'No matching Items' : 'Create your first Item'" />
      <UPageList divide>
        <UPageCard v-for="row in rows" :key="row.id" :title="row.name" :description="row.description || undefined"
          :to="`/workspace/menus/items/${encodeURIComponent(row.id)}`" variant="ghost" />
      </UPageList>
      <UModal v-model:open="open" title="Create Item">
        <template #body><KitchenItemForm :key="scopeKey" label="Create Item" :submit="createItem" /></template>
      </UModal>
    </UPageBody>
    <UProgress v-else />
  </UPage>
</template>

<script setup lang="ts">
import type { KitchenItemFields } from 'fireux-kitchens/entities/Kitchen/records/Item/shared/item.model'

const { kitchenId, kitchen: { data: kitchen } } = useKitchenWorkspace()
const { data, error, create, scopeKey } = useKitchenItemCollection(kitchenId)
const open = ref(false)
const search = ref('')
const rows = computed(() => (data.value ?? []).filter(item =>
  `${item.name} ${item.description}`.toLowerCase().includes(search.value.trim().toLowerCase())))
async function createItem(fields: KitchenItemFields, signal: AbortSignal) {
  const item = await create(fields, signal)
  if (item && !signal.aborted) await navigateTo(`/workspace/menus/items/${encodeURIComponent(item.id)}`)
}
</script>
