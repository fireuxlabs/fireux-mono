<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Collection.vue -->
<template>
  <section v-if="items" class="item-index">
    <UBreadcrumb :items="breadcrumb" class="item-index-breadcrumb" />
    <header class="item-index-header">
      <div>
        <h2 class="title title--editorial item-index-title">Kitchen Items</h2>
        <p class="item-index-summary">
          <template v-if="kitchenName">{{ kitchenName }} · </template>{{ countLabel }}
        </p>
      </div>
      <div v-if="items.length" class="item-index-tools">
        <UInput v-model="search" class="item-index-search" type="search" size="xl" icon="i-lucide-search" placeholder="Search Items" aria-label="Search Items" />
        <UDrawer v-model:open="filtersOpen" title="Filters" close class="item-index-filter-trigger" @update:open="setFiltersOpen">
          <UButton label="Filters" icon="i-lucide-list-filter" color="neutral" variant="outline" />
          <template #body>
            <KitchenItemFilters
              v-model:availability="draft.availability"
              v-model:kind="draft.kind"
              :availability-options="availabilityOptions"
              :kind-options="kindOptions"
              mobile
            />
          </template>
          <template #footer>
            <UButton class="item-index-apply" :label="resultLabel" block @click="applyDraft" />
          </template>
        </UDrawer>
        <UFieldGroup class="item-index-views" role="group" aria-label="Item layout">
          <UButton label="Pill" icon="i-lucide-list" color="neutral" :variant="cardView ? 'outline' : 'soft'" :aria-pressed="!cardView" @click="cardView = false" />
          <UButton label="Card" icon="i-lucide-layout-grid" color="neutral" :variant="cardView ? 'soft' : 'outline'" :aria-pressed="cardView" @click="cardView = true" />
        </UFieldGroup>
      </div>
    </header>

    <UEmpty v-if="!items.length" title="No Items in this Kitchen yet" />
    <div v-else class="item-index-layout">
      <aside class="item-index-filters" aria-label="Item filters">
        <h3>Filters</h3>
        <KitchenItemFilters
          v-model:availability="selection.availability"
          v-model:kind="selection.kind"
          :availability-options="availabilityOptions"
          :kind-options="kindOptions"
        />
      </aside>

      <div class="item-index-results">
        <UEmpty v-if="!filtered.length" title="No matching Items" description="Try another search or clear the filters.">
          <template #actions><UButton label="Clear search and filters" color="neutral" variant="outline" @click="reset" /></template>
        </UEmpty>
        <ul v-else-if="cardView" class="item-index-cards" aria-label="Items in Card view">
          <li v-for="row in filtered" :key="row.id">
            <ItemCard :item="withoutPrice(row)" :to="itemTo(row.id)" landscape>
              <template #metadata><KitchenItemMetadata :item="row" /></template>
            </ItemCard>
          </li>
        </ul>
        <template v-else>
          <div class="item-index-columns" aria-hidden="true">
            <span>Item</span><span>Classification</span><span>Availability</span>
          </div>
          <ul aria-label="Items in Pill view">
            <li v-for="row in filtered" :key="row.id">
              <ULink :to="itemTo(row.id)" raw class="item-index-row">
                <ItemPill class="item-index-pill" :item="withoutPrice(row)" crop />
                <KitchenItemMetadata class="item-index-row-status" :item="row" />
                <UIcon class="item-index-arrow" name="i-lucide-chevron-right" aria-hidden="true" />
              </ULink>
            </li>
          </ul>
        </template>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../shared/item.model'

const props = defineProps<{ items?: KitchenItem[]; basePath: string; kitchenName?: string }>()
const search = ref('')
const cardView = ref(false)
const filtersOpen = ref(false)
const selection = reactive({ availability: 'all', kind: 'all' })
const draft = reactive({ ...selection })
const breadcrumb = [{ label: 'Menus', to: props.basePath.replace(/\/items\/?$/, '') }, { label: 'Items' }]

function normalize(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
}

const searched = computed(() => {
  const query = normalize(search.value.trim())
  return (props.items ?? []).filter(item =>
    normalize(item.name).includes(query) || normalize(item.description ?? '').includes(query),
  )
})

function matching(filters: typeof selection) {
  return searched.value.filter(item =>
    (filters.availability === 'all' || item.available === (filters.availability === 'available')) &&
    (filters.kind === 'all' || (item.item_kind ?? 'unspecified') === filters.kind),
  )
}

const filtered = computed(() => matching(selection))
const countLabel = computed(() => {
  const total = props.items?.length ?? 0
  return filtered.value.length === total
    ? itemCount(total)
    : `${filtered.value.length} of ${itemCount(total)}`
})
const resultLabel = computed(() => `Show ${itemCount(matching(draft).length)}`)

const availabilityOptions = computed(() => [
  { label: 'All', value: 'all', count: searched.value.length },
  { label: 'Available', value: 'available', count: searched.value.filter(item => item.available).length },
  { label: 'Unavailable', value: 'unavailable', count: searched.value.filter(item => !item.available).length },
])
const kindOptions = computed(() => [
  { label: 'All', value: 'all', count: searched.value.length },
  ...(['unspecified', 'food', 'drink', 'merchandise'] as const).map(value => ({
    label: value.charAt(0).toUpperCase() + value.slice(1),
    value,
    count: searched.value.filter(item => (item.item_kind ?? 'unspecified') === value).length,
  })),
])

function itemCount(count: number) {
  return `${count} ${count === 1 ? 'Item' : 'Items'}`
}

function setFiltersOpen(open: boolean) {
  if (open) Object.assign(draft, selection)
}

function applyDraft() {
  Object.assign(selection, draft)
  filtersOpen.value = false
}

function reset() {
  search.value = ''
  selection.availability = 'all'
  selection.kind = 'all'
}

function itemTo(id: string) {
  return `${props.basePath.replace(/\/$/, '')}/${encodeURIComponent(id)}`
}

function withoutPrice(item: KitchenItem) {
  return { ...item, price: undefined }
}
</script>

<style scoped>
.item-index {
  container-type: inline-size;
  max-inline-size: 70rem;
  margin-inline: auto;
  padding: .375rem .25rem 2rem;
}

.item-index-breadcrumb { margin-block-end: .75rem; }

.item-index-header {
  display: grid;
  gap: 1rem;
  padding-block-end: 1rem;
  border-block-end: 1px solid var(--ui-border);
}

.item-index-title {
  color: var(--ui-text-highlighted);
  font-size: clamp(2.5rem, 4.4cqi, 3.125rem);
}

.item-index-summary {
  margin-block-start: .55rem;
  color: var(--ui-text-muted);
  font-size: .875rem;
}

.item-index-tools {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: .75rem;
}

.item-index-search { grid-column: 1 / -1; }
.item-index-filter-trigger { justify-self: start; }
.item-index-views { justify-self: end; }

.item-index-apply { --ui-primary: var(--ui-color-primary-950); }
:global(.dark .item-index-apply) { --ui-primary: var(--ui-color-primary-300); }

.item-index-layout { padding-block-start: 1rem; }
.item-index-filters, .item-index-columns, .item-index-arrow { display: none; }
.item-index-results { min-inline-size: 0; }

.item-index-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: .625rem;
  row-gap: .15rem;
  padding-block: .3125rem;
  color: var(--ui-text);
  border-block-end: 1px solid var(--ui-border);
}

.item-index-row:hover { background: var(--ui-bg-elevated); }

.item-index-row:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: -2px;
}

.item-index-pill { inline-size: min(100%, 17.1875rem); }

.item-index-row-status { display: contents; }

.item-index-row-status :deep(.item-classification) {
  grid-area: 2 / 1;
  padding-inline-start: 2.75rem;
}

.item-index-row-status :deep(.item-availability) {
  grid-area: 1 / 2;
}

.item-index-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(9.5rem, 100%), 1fr));
  gap: .75rem;
}

.item-index-cards > li > :first-child { block-size: 100%; }

@container (min-width: 53rem) {
  .item-index-header {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    padding-block-end: .75rem;
  }

  .item-index-tools {
    grid-template-columns: minmax(13rem, 17.75rem) auto;
    gap: 1.75rem;
  }

  .item-index-search { grid-column: 1; }
  .item-index-views { align-self: stretch; }
  .item-index-filter-trigger { display: none; }
  .item-index-layout {
    display: grid;
    grid-template-columns: minmax(10rem, 14rem) minmax(0, 1fr);
    gap: 1.375rem;
  }

  .item-index-filters {
    display: block;
    padding-inline-end: 1.375rem;
    border-inline-end: 1px solid var(--ui-border);
  }

  .item-index-filters > h3 {
    margin-block-bottom: 1.75rem;
    color: var(--ui-text-highlighted);
    font-weight: 600;
  }

  .item-index-columns, .item-index-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(7rem, 24%) minmax(7rem, 19%) 1.5rem;
    align-items: center;
    column-gap: .5rem;
  }

  .item-index-row { padding-block: .375rem; }

  .item-index-columns {
    padding-block: .5rem 1rem;
    border-block-end: 1px solid var(--ui-border);
    color: var(--ui-text-muted);
    font-size: .6875rem;
    font-weight: 700;
    letter-spacing: .1em;
    text-transform: uppercase;
  }

  .item-index-row-status {
    display: grid;
    grid-column: span 2;
    grid-template-columns: subgrid;
    align-items: center;
    font-size: .8125rem;
  }

  .item-index-row-status :deep(.item-classification),
  .item-index-row-status :deep(.item-availability) {
    grid-area: auto;
    padding-inline-start: 0;
  }

  .item-index-arrow { display: block; color: var(--ui-text-muted); }

  .item-index-cards {
    grid-template-columns: repeat(auto-fill, minmax(min(11.5rem, 100%), 1fr));
    gap: 1rem;
  }
}
</style>
