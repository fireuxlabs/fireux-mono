<template>
  <UTabs v-model="view" :items="views" aria-label="Item presentation">
    <template #content>
      <div v-if="view === 'pill'" class="item-pills">
        <ItemPill v-for="item in items" :key="item.id" :item="item" currency="CHF" />
      </div>

      <UPageGrid v-else-if="view === 'card'">
        <ItemCard v-for="item in items" :key="item.id" :item="item" currency="CHF" />
      </UPageGrid>

      <ItemDetail v-else :item="view === 'customer' ? customerItem : tortilla" currency="CHF">
        <UBadge label="Vegetarian" color="neutral" variant="subtle" />
        <UAlert icon="i-lucide-info" color="neutral" variant="outline" title="Contains egg" />
        <UAccordion v-if="view === 'detail'" :items="foodDetails" />
        <DocsFoodItemOptions v-else v-model:portion="portion" v-model:aioli="aioli" />
      </ItemDetail>
    </template>
  </UTabs>
</template>

<script setup lang="ts">
import type { KitchenItem } from 'fireux-kitchens/models/item'

const views = [
  { label: 'Pill', value: 'pill' },
  { label: 'Card', value: 'card' },
  { label: 'Workspace Detail', value: 'detail' },
  { label: 'Public Detail', value: 'customer' },
]

const minimalItem = { id: 'tortilla-study', name: 'Tortilla de Patata' }
const tortilla = {
  ...minimalItem,
  description: 'Golden Spanish omelette with tender sliced potatoes and slow-cooked onions.',
  image: '/img/item/tortilla-study.jpg',
  price: 12,
  item_kind: 'food',
} satisfies KitchenItem

const items = [
  tortilla,
  { id: 'octopus-roll', name: 'Octopus roll', description: 'Octopus, pickled onion and chimichurri.', image: '/img/item/food-item.png', price: 24, item_kind: 'food' },
]

const foodDetails = [
  { label: 'Ingredients', content: 'Potatoes, eggs, onion, olive oil and sea salt.' },
  { label: 'Portions and extras', content: 'Single slice, 180 g, or a sharing plate, 360 g. House aioli is available as an extra.' },
  { label: 'Recipe and nutrition', content: 'A recipe can be linked when available. Nutrition is shown when verified information exists for the portion.' },
]

const view = ref('pill')
const portion = ref<'single' | 'sharing'>('single')
const aioli = ref(false)
const customerItem = computed(() => ({
  ...tortilla,
  price: (portion.value === 'single' ? tortilla.price : 21) + (aioli.value ? 2.5 : 0),
}))
</script>

<style scoped>
.item-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
</style>
