<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Collection.vue -->
<template>
  <section class="workspace-page" aria-labelledby="items-title">
    <header class="workspace-heading">
      <h1 id="items-title" class="title">Items</h1>
      <UModal v-if="items && !kitchenError" :key="scopeKey" title="Create Item">
        <UButton icon="i-lucide-plus" label="New Item" color="neutral" size="xl" />
        <template #body>
          <KitchenItemForm label="Create Item" :submit="createItem" />
        </template>
      </UModal>
    </header>

    <UAlert v-if="error || kitchenError" color="error" title="Could not load Items">
      <template v-if="error" #actions><UButton label="Try again" color="neutral" @click="refresh()" /></template>
    </UAlert>
    <UProgress v-else-if="!items" aria-label="Loading Items" />
    <UEmpty v-else-if="!items.length" title="Create your first Item" description="Choose New Item to start your catalogue." />
    <template v-else>
      <UInput v-model="search" type="search" aria-label="Search Items" placeholder="Search Items" icon="i-lucide-search" size="xl" />
      <UEmpty v-if="!rows.length" title="No matching Items" />
      <ul v-else>
        <li v-for="item in rows" :key="item.id">
          <KitchenItemCard :item="item" :to="itemPath(item.id)" />
        </li>
      </ul>
    </template>
  </section>
</template>

<script setup lang="ts">
import type { KitchenItemFields } from '../shared/item.model'

const { kitchen, error: kitchenError } = useKitchenWorkspace()
const { data: items, error, create, refresh, scopeKey } = kitchen.value.items.collection()
const search = ref('')
watch(scopeKey, () => { search.value = '' })

const rows = computed(() => {
  const query = search.value.trim().toLowerCase()
  return (items.value ?? [])
    .filter(item => (item.name + ' ' + item.description).toLowerCase().includes(query))
    .sort((a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id))
})

function itemPath(id: string) {
  return `/workspace/items/${encodeURIComponent(id)}`
}

async function createItem(fields: KitchenItemFields, signal: AbortSignal) {
  const item = await create(fields, signal)
  if (item && !signal.aborted) await navigateTo(itemPath(item.id))
}
</script>
