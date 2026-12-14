<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Toolbar.vue -->
<template>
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
    <USelect
      v-model="category"
      :items="filters"
      :content="{ position: 'item-aligned' }"
      aria-label="Filter by category"
      size="xl"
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
</template>

<script setup lang="ts">
import { itemCategories } from '../shared/item.model'

const props = defineProps<{ hasUncategorised?: boolean }>()
const search = defineModel<string>('search', { required: true })
const category = defineModel<string>('category', { required: true })
const alphabetical = defineModel<boolean>('alphabetical', { required: true })
const grid = defineModel<boolean>('grid', { required: true })

const filters = computed(() => [
  { label: 'All', value: 'all' },
  ...itemCategories,
  ...(props.hasUncategorised ? [{ label: 'Uncategorised', value: 'uncategorised' }] : []),
])
</script>

<style scoped>
.item-tools {
  display: flex;
  flex-wrap: wrap;
  gap: .75rem;
}

.item-search {
  flex: 1;
  min-inline-size: 8rem;
  max-inline-size: 30rem;
  margin-inline-end: auto;
}
</style>
