<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Collection.vue -->
<template>
  <section class="item-index" aria-labelledby="items-title">
    <header>
      <div>
        <h2 id="items-title" class="title">Items</h2>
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

    <UAlert v-if="error || kitchenError" color="error" title="Could not load Items" />
    <UProgress v-else-if="!items" aria-label="Loading Items" />
    <UEmpty v-else-if="!items.length" title="Create your first Item" description="Choose New Item to start your catalogue." />
    <template v-else>
      <KitchenItemToolbar
        v-model:search="search"
        v-model:category="category"
        v-model:alphabetical="alphabetical"
        v-model:grid="grid"
        :has-uncategorised="hasUncategorised"
      />

      <UEmpty v-if="!rows.length" title="No matching Items">
        <template #actions>
          <UButton label="Clear filters" color="neutral" variant="outline" @click="clearFilters" />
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

const { kitchenId, kitchenDetail: { data: kitchen }, error: kitchenError } = useKitchenWorkspace()
const { data: items, error, create, scopeKey } = useKitchenItem(kitchenId).collection()
const search = ref('')
const category = ref('all')
const alphabetical = ref(false)
const grid = ref(false)

const hasUncategorised = computed(() => items.value?.some(item => !item.category))

function clearFilters() {
  search.value = ''
  category.value = 'all'
}

watch(scopeKey, clearFilters)
watch(hasUncategorised, (available) => {
  if (available === false && category.value === 'uncategorised') category.value = 'all'
})

const rows = computed(() => {
  const query = search.value.trim().toLowerCase()
  const matches = (items.value ?? []).filter(item =>
    (category.value === 'all' || (item.category ?? 'uncategorised') === category.value) &&
    `${item.name} ${item.description}`.toLowerCase().includes(query))
  return alphabetical.value ? matches.sort((a, b) => a.name.localeCompare(b.name)) : matches
})

function itemPath(id: string) {
  return `/workspace/items/${encodeURIComponent(id)}`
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
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
}

header {
  display: flex;
  flex-wrap: wrap;
  gap: .75rem;
  align-items: center;
  justify-content: space-between;
}

header p {
  overflow-wrap: anywhere;
  margin-block-start: .5rem;
  color: var(--ui-text-muted);
  font-size: .875rem;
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
