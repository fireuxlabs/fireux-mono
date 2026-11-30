<template>
  <UPage>
    <UPageHeader
      headline="Kitchen extension"
      title="Food Item"
      description="Four ways to present Tortilla de Patata using the same Core Item card."
    />
    <UPageBody>
      <UAlert
        icon="i-lucide-flask-conical"
        color="neutral"
        variant="subtle"
        title="Design preview"
        description="The photo, ingredients, allergens, portions, and prices are illustrative. They are not saved La Tap information."
      />

      <UTabs v-model="view" :items="views" aria-label="Item presentation">
        <template #content>
          <ItemDetailCard v-if="view === 'minimal'" :item="minimalItem" />

          <UPageGrid v-else-if="view === 'collection'">
            <ItemDetailCard :item="tortilla" currency="CHF">
              <UBadge label="Vegetarian" color="neutral" variant="subtle" />
            </ItemDetailCard>
          </UPageGrid>

          <ItemDetailCard v-else :item="view === 'customer' ? customerItem : tortilla" currency="CHF">
            <UBadge label="Vegetarian" color="neutral" variant="subtle" />
            <UAlert icon="i-lucide-info" color="neutral" variant="outline" title="Contains egg" />
            <UAccordion v-if="view === 'detail'" :items="foodDetails" />
            <DocsFoodItemOptions v-else v-model:portion="portion" v-model:aioli="aioli" />
          </ItemDetailCard>
        </template>
      </UTabs>

      <DocsItemCardReference />
      <DocsKitchenItemModel />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import type { KitchenItem } from 'fireux-kitchens/models/item'

definePageMeta({ layout: 'library' })
useHead({ title: 'Food Item · Misebox Components' })

const views = [
  { label: 'Minimal', value: 'minimal' },
  { label: 'Collection', value: 'collection' },
  { label: 'Detail', value: 'detail' },
  { label: 'Customer', value: 'customer' },
]

const minimalItem = { id: 'tortilla-study', name: 'Tortilla de Patata' }
const tortilla = {
  ...minimalItem,
  description: 'Golden Spanish omelette with tender sliced potatoes and slow-cooked onions.',
  image: '/img/item/tortilla-study.jpg',
  price: 12,
  item_kind: 'food',
} satisfies KitchenItem

const foodDetails = [
  { label: 'Ingredients', content: 'Potatoes, eggs, onion, olive oil and sea salt.' },
  { label: 'Portions and extras', content: 'Single slice, 180 g, or a sharing plate, 360 g. House aioli is available as an extra.' },
  { label: 'Recipe and nutrition', content: 'A recipe can be linked when available. Nutrition is shown when verified information exists for the portion.' },
]

const view = ref('customer')
const portion = ref<'single' | 'sharing'>('single')
const aioli = ref(false)
const customerItem = computed(() => ({
  ...tortilla,
  price: (portion.value === 'single' ? tortilla.price : 21) + (aioli.value ? 2.5 : 0),
}))
</script>
