<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Collection.vue -->
<template>
  <section ref="page" class="workspace-page" aria-labelledby="items-title">
    <header class="workspace-heading">
      <div>
        <span class="workspace-label">{{ kitchen?.name }}</span>
        <h1 id="items-title" class="title">Items<sup v-if="items"> {{ items.length }}</sup></h1>
      </div>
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
      <KitchenItemToolbar v-model:search="search" v-model:categories="categories" v-model:grid="grid" :items="items" />
      <div v-if="search || categories.length" class="workspace-actions">
        <span role="status">{{ rows.length }} of {{ items.length }} Items</span>
        <UButton label="Clear filters" color="neutral" variant="link" @click="clearFilters" />
      </div>
      <UEmpty v-if="!rows.length" title="No matching Items" description="Try a different category or search." />
      <div v-else :class="{ split }">
        <ul :class="grid ? 'item-grid' : 'item-list'">
          <li v-for="item in rows" :key="item.id">
            <KitchenItemCard
              :item="item" :to="itemPath(item.id)" :grid="grid"
              :selected="split ? focused?.id === item.id : undefined" @select="selectedId = item.id"
            />
          </li>
        </ul>
        <aside v-if="split && focused" aria-label="Selected Item">
          <KitchenItemProfile :item="focused" preview>
            <UButton label="Open Item" size="xl" color="neutral" trailing-icon="i-lucide-arrow-up-right" :to="itemPath(focused.id)" />
          </KitchenItemProfile>
        </aside>
      </div>
    </template>
  </section>
</template>

<script setup lang="ts">
import type { KitchenItemCategory, KitchenItemFields } from '../shared/item.model'

const { kitchenId, kitchenDetail: { data: kitchen }, error: kitchenError } = useKitchenWorkspace()
const { data: items, error, create, refresh, scopeKey } = useKitchenItem(kitchenId).collection()
const catalogueView = useState('kitchenItemCatalogue', () => ({
  scope: scopeKey.value,
  search: '',
  categories: [] as (KitchenItemCategory | undefined)[],
  grid: false,
  selectedId: '',
}))
const { search, categories, grid, selectedId } = toRefs(catalogueView.value)
const page = useTemplateRef('page')
const wide = ref(false)
const split = computed(() => wide.value && !grid.value)
watch(page, (element, _, onCleanup) => {
  if (!element) return
  const observer = new ResizeObserver(([entry]) => { wide.value = !!entry && entry.contentRect.width >= 760 })
  observer.observe(element)
  onCleanup(() => observer.disconnect())
})

function clearFilters() {
  search.value = ''
  categories.value = []
}

watch(scopeKey, scope => {
  if (catalogueView.value.scope === scope) return
  catalogueView.value.scope = scope
  clearFilters()
  selectedId.value = ''
  grid.value = false
}, { immediate: true })

const rows = computed(() => {
  const query = search.value.trim().toLowerCase()
  return (items.value ?? []).filter(item =>
    (!categories.value.length || categories.value.includes(item.category)) &&
    `${item.name} ${item.description}`.toLowerCase().includes(query))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base', numeric: true, ignorePunctuation: true }) || a.id.localeCompare(b.id))
})
const focused = computed(() => rows.value.find(item => item.id === selectedId.value) ?? rows.value[0])

function itemPath(id: string) {
  return `/workspace/items/${encodeURIComponent(id)}`
}

async function createItem(fields: KitchenItemFields, signal: AbortSignal) {
  const item = await create(fields, signal)
  if (item && !signal.aborted) await navigateTo(itemPath(item.id))
}
</script>

<style scoped>
.split {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(17.5rem, 1fr);
  gap: clamp(1.25rem, 3.5cqi, 3rem);
  align-items: start;
}
aside { position: sticky; top: 1rem; }
.item-list li + li { margin-top: .125rem; }
.item-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(15rem, 100%), 1fr));
  gap: 1.5rem 1.25rem;
}
@container (max-width: 47.5rem) {
  .item-list li + li { border-top: 1px solid var(--ui-border); }
  .item-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem .75rem; }
}
</style>
