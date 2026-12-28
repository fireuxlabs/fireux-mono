<!-- packages/extensions/fireux-kitchens/entities/Item/components/Collection.vue -->
<template>
  <section class="workspace-page" aria-labelledby="items-title">
    <header class="workspace-heading">
      <h1 id="items-title" class="title">Items</h1>
      <UModal v-if="catalogue" :key="scopeKey" title="New Item" :dismissible="false" :close="false">
        <UButton icon="i-lucide-plus" label="New Item" color="neutral" />
        <template #body="{ close }">
          <KitchenItemForm :submit="createItem" @close="close" />
        </template>
      </UModal>
    </header>
    <UAlert v-if="error" color="error" title="Could not load Items">
      <template #actions><UButton label="Try again" color="neutral" @click="refresh()" /></template>
    </UAlert>
    <UProgress v-else-if="status === 'pending'" aria-label="Loading Items" />
    <UEmpty v-else-if="catalogue?.length === 0" title="No Items yet" />
    <template v-else-if="catalogue">
      <UInput v-model="search" type="search" aria-label="Search Items" placeholder="Search Items" icon="i-lucide-search" />
      <UEmpty v-if="!rows.length" title="No matching Items" />
      <ul v-else class="divide-y divide-default">
        <li v-for="item in rows" :key="scopeKey + '/' + item.id">
          <KitchenItemCard :item="item" :to="itemPath(item.id)" />
        </li>
      </ul>
    </template>
  </section>
</template>

<script setup lang="ts">
import { matchesItem, type KitchenItemFields } from '../shared/item.model'

const props = defineProps<{ base: string }>()
const { items } = useKitchenWorkspace()
const { create } = items
const { data: catalogue, status, error, refresh, scopeKey } = items.read()
const search = ref('')
watch(scopeKey, () => { search.value = '' })
const rows = computed(() => catalogue.value?.filter(item => matchesItem(item, search.value))
  .sort((a, b) => a.name.localeCompare(b.name)) ?? [])

function itemPath(id: string) {
  return props.base + '/' + encodeURIComponent(id)
}

async function createItem(fields: KitchenItemFields, signal: AbortSignal) {
  const item = await create(fields, signal)
  if (item && !signal.aborted) await navigateTo(itemPath(item.id))
}
</script>
