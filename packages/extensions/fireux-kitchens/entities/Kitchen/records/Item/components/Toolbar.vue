<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Toolbar.vue -->
<template>
  <div class="item-tools">
    <UInput
      v-model="search" class="item-search" type="search" icon="i-lucide-search"
      size="xl" placeholder="Search Items" aria-label="Search Items"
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
    <UFieldGroup role="group" aria-label="Item layout">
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
import { itemCategories, type KitchenItem, type KitchenItemCategory } from '../shared/item.model'

const props = defineProps<{ items: KitchenItem[] }>()
const search = defineModel<string>('search', { required: true })
const categories = defineModel<(KitchenItemCategory | undefined)[]>('categories', { required: true })
const grid = defineModel<boolean>('grid', { required: true })

const filters = computed(() => [...itemCategories.map(c => c.value), undefined]
  .map(value => ({ value, count: props.items.filter(item => item.category === value).length }))
  .filter(({ value, count }) => value || count))

function toggle(value: KitchenItemCategory | undefined) {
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
@container (max-width: 64rem) {
  .item-tools { grid-template-columns: 1fr auto; }
  .categories { grid-area: 2 / 1 / 3 / -1; }
}
@container (max-width: 28rem) {
  .item-tools { padding-top: 0; border-top: 0; }
  .categories, .categories button { gap: .3rem; }
  .categories button { padding-inline: .5rem; }
}
</style>
