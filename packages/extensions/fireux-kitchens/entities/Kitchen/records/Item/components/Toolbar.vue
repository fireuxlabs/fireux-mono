<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Toolbar.vue -->
<template>
  <div class="item-tools" :class="{ searching: expanded || search }" @focusout="leaveToolbar">
    <UButton
      ref="trigger" class="search-trigger" icon="i-lucide-search" aria-label="Search Items"
      size="xl" color="neutral" variant="ghost" @click="openSearch"
    />
    <UInput
      ref="input" v-model="search" class="item-search" type="search" icon="i-lucide-search"
      size="xl" placeholder="Search Items" aria-label="Search Items"
      @keydown.esc.prevent="closeSearch"
    />
    <div class="categories" role="group" aria-label="Filter categories">
      <button
        v-for="{ value, count } in filters" :key="value"
        type="button" :aria-pressed="categories.includes(value)" @click="toggle(value)"
      >
        <KitchenItemCategory :category="value" :checked="categories.includes(value)" />
        <span>{{ count }}</span>
      </button>
    </div>
    <UButton
      class="switch-view" size="xl" color="neutral" variant="ghost"
      :icon="grid ? 'i-lucide-list' : 'i-lucide-layout-grid'" :aria-label="grid ? 'List view' : 'Grid view'" @click="grid = !grid"
    />
    <UFieldGroup class="views" role="group" aria-label="Item layout">
      <UButton
        icon="i-lucide-list" aria-label="List view" :aria-pressed="!grid"
        size="xl" color="neutral" :variant="grid ? 'ghost' : 'soft'" @click="grid = false"
      />
      <UButton
        icon="i-lucide-layout-grid" aria-label="Grid view" :aria-pressed="grid"
        size="xl" color="neutral" :variant="grid ? 'soft' : 'ghost'" @click="grid = true"
      />
    </UFieldGroup>
  </div>
</template>

<script setup lang="ts">
import { itemCategories, type ItemCategory, type KitchenItem } from '../shared/item.model'

const props = defineProps<{ items: KitchenItem[] }>()
const search = defineModel<string>('search', { required: true })
const categories = defineModel<(ItemCategory | undefined)[]>('categories', { required: true })
const grid = defineModel<boolean>('grid', { required: true })

const expanded = ref(false)
const input = useTemplateRef('input')
const trigger = useTemplateRef('trigger')

async function openSearch() {
  expanded.value = true
  await nextTick()
  input.value?.inputRef?.focus()
}

function leaveToolbar(event: FocusEvent) {
  if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) expanded.value = false
}

async function closeSearch() {
  search.value = ''
  expanded.value = false
  await nextTick()
  trigger.value?.$el.focus()
}

const filters = computed(() => [...itemCategories.map(c => c.value), undefined]
  .map(value => ({ value, count: props.items.filter(item => item.category === value).length }))
  .filter(({ value, count }) => value || count))

function toggle(value: ItemCategory | undefined) {
  categories.value = categories.value.includes(value)
    ? categories.value.filter(category => category !== value)
    : [...categories.value, value]
}
</script>

<style scoped>
.item-tools {
  display: grid;
  grid-template-columns: minmax(10rem, 32rem) 1fr auto;
  align-items: center;
  gap: .85rem;
  padding-block: .875rem;
  border-block: 1px solid var(--ui-border);
}
.categories, button { display: flex; align-items: center; gap: .5rem; }
.categories { flex-wrap: wrap; }
.categories button {
  min-height: 2.5rem;
  padding-inline: .75rem;
  cursor: pointer;
  border: 1px solid var(--ui-border);
  border-radius: 2rem;
  color: var(--ui-text-toned);
  font-size: .83rem;
  font-variant-numeric: tabular-nums;
}
.categories button:hover { background: var(--ui-bg-muted); }
.categories button[aria-pressed=true] {
  color: var(--ui-text-highlighted);
  background: var(--ui-bg-elevated);
  border-color: currentColor;
}
.search-trigger, .switch-view { display: none; }
@container (max-width: 64rem) {
  .item-tools { grid-template-columns: auto 1fr auto; gap: .5rem; }
  .item-tools:not(.searching) .search-trigger { display: inline-flex; }
  .item-tools:not(.searching) .item-search { display: none; }
  .searching { grid-template-columns: 1fr auto; }
  .searching .categories { grid-area: 2 / 1 / 3 / -1; }
}
@container (max-width: 32rem) {
  .item-tools { padding-top: 0; border-top: 0; gap: .25rem; }
  .categories, .categories button { gap: .15rem; }
  .categories button { padding-inline: .2rem; font-size: .75rem; }
  .switch-view { display: inline-flex; }
  .views { display: none; }
}
@container (max-width: 22rem) {
  .item-tools { grid-template-columns: 1fr auto; }
  .item-tools:not(.searching) .search-trigger { display: none; }
  .item-tools:not(.searching) .item-search { display: inline-flex; }
  .categories { grid-area: 2 / 1 / 3 / -1; }
}
</style>
