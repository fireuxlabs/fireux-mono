<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Collection.vue -->
<template>
  <section class="item-index" aria-labelledby="items-title">
    <header>
      <div>
        <h2 id="items-title" class="title title--editorial">Kitchen Items</h2>
        <p v-if="kitchen">
          {{ kitchen.name }}
          <template v-if="items"> · {{ items.length }} {{ items.length === 1 ? 'Item' : 'Items' }}</template>
        </p>
      </div>
      <UModal v-if="items && !kitchenError" title="Create Item">
        <UButton icon="i-lucide-plus" label="New Item" color="neutral" size="lg" />
        <template #body>
          <KitchenItemForm :key="scopeKey" label="Create Item" :submit="createItem" />
        </template>
      </UModal>
    </header>

    <UAlert v-if="error || kitchenError" color="error" title="Could not load Kitchen Items" />
    <UProgress v-else-if="!items" aria-label="Loading Kitchen Items" />
    <UEmpty v-else-if="!items.length" title="Create your first Item" description="Choose New Item to start your catalogue." />
    <template v-else>
      <div class="item-tools">
        <UInput
          v-model="search"
          class="item-search"
          type="search"
          icon="i-lucide-search"
          size="xl"
          placeholder="Search Items"
          aria-label="Search Items"
        />
        <UButton
          icon="i-lucide-arrow-down-up"
          :label="alphabetical ? 'A–Z' : 'Sort'"
          aria-label="Sort by name"
          :aria-pressed="alphabetical"
          color="neutral"
          variant="outline"
          @click="alphabetical = !alphabetical"
        />
        <UFieldGroup aria-label="Item layout" role="group">
          <UButton
            icon="i-lucide-rows-3"
            aria-label="List view"
            :aria-pressed="!grid"
            color="neutral"
            :variant="grid ? 'outline' : 'soft'"
            @click="grid = false"
          />
          <UButton
            icon="i-lucide-layout-grid"
            aria-label="Grid view"
            :aria-pressed="grid"
            color="neutral"
            :variant="grid ? 'soft' : 'outline'"
            @click="grid = true"
          />
        </UFieldGroup>
      </div>

      <UEmpty v-if="!rows.length" title="No matching Items">
        <template #actions>
          <UButton label="Clear search" color="neutral" variant="outline" @click="search = ''" />
        </template>
      </UEmpty>
      <ul v-else :class="grid ? 'item-grid' : 'item-list'">
        <li v-for="item in rows" :key="item.id">
          <KitchenItemCard :item="item" :to="itemPath(item.id)" :grid="grid" />
        </li>
      </ul>
    </template>
  </section>
</template>

<script setup lang="ts">
import type { KitchenItemFields } from '../shared/item.model'

const { kitchenId, kitchen: { data: kitchen }, error: kitchenError } = useKitchenWorkspace()
const { data: items, error, create, scopeKey } = useKitchenItemCollection(kitchenId)
const search = ref('')
const alphabetical = ref(false)
const grid = ref(false)

const rows = computed(() => {
  const query = search.value.trim().toLowerCase()
  const matches = (items.value ?? []).filter(item =>
    `${item.name} ${item.description}`.toLowerCase().includes(query))
  return alphabetical.value ? matches.sort((a, b) => a.name.localeCompare(b.name)) : matches
})

function itemPath(id: string) {
  return `/workspace/menus/items/${encodeURIComponent(id)}`
}

async function createItem(fields: KitchenItemFields, signal: AbortSignal) {
  const item = await create(fields, signal)
  if (item && !signal.aborted) await navigateTo(itemPath(item.id))
}
</script>

<style scoped>
.item-index {
  container-type: inline-size;
  max-inline-size: 70rem;
  margin-inline: auto;
  padding-block: .375rem 2rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
}

header, .item-tools {
  display: flex;
  flex-wrap: wrap;
  gap: .75rem;
}

header {
  align-items: center;
  justify-content: space-between;
}

.title {
  color: var(--ui-text-highlighted);
  font-size: clamp(2rem, 5cqi, 3.125rem);
}

header p {
  overflow-wrap: anywhere;
  margin-block-start: .5rem;
  color: var(--ui-text-muted);
  font-size: .875rem;
}

.item-search {
  flex: 1;
  min-inline-size: 8rem;
  max-inline-size: 30rem;
  margin-inline-end: auto;
}

.item-list li {
  border-block-start: 1px solid var(--ui-border);
}

.item-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr));
  gap: 1rem;
}
</style>
