<!-- projects/misebox/misebox-app/app/pages/docs/components/menu.vue -->
<template>
  <UPage>
    <UPageHeader :title="menu.name" :description="menu.description">
      <template #links>
        <UButton to="/docs/components/item" label="Item study" color="neutral" variant="outline" />
      </template>
    </UPageHeader>

    <UPageBody>
      <MenuItemStudyCollection :items="menu.items" :currency="currency" @select="openItem" />

      <UModal v-model:open="open" title="Item details" description="Review ingredients and allergen information.">
        <template #body>
          <ItemDetail v-if="selected" :item="selected.item" :currency="currency">
            <UAlert color="warning" variant="subtle" title="Allergens" :description="selected.allergens" />
            <p>{{ selected.ingredients }}</p>
          </ItemDetail>
          <UEmpty v-else title="Item details unavailable" />
        </template>
      </UModal>

      <UAccordion :items="studySections">
        <template #item>
          <ItemDetail :item="tortilla" :currency="currency" />
        </template>
        <template #packet>
          <pre><code>{{ JSON.stringify(menu.items[0], null, 2) }}</code></pre>
        </template>
      </UAccordion>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import type { Item } from 'fireux-core/item'
import type { Menu } from 'fireux-kitchens/models/menu'
import MenuItemStudyCollection from '../../../dev/MenuItemStudyCollection.vue'

definePageMeta({ layout: 'docs' })
useHead({ title: 'Menu · Misebox Components' })

const currency = 'CHF'
const tortilla: Item = {
  id: 'tortilla',
  name: 'Tortilla de Patata',
  description: 'Golden Spanish omelette with tender sliced potatoes and slow-cooked onions.',
  image: '/img/item/tortilla-study.jpg',
  price: 12,
  item_kind: 'food',
}
const octopus: Item = {
  id: 'octopus-roll',
  name: 'Octopus roll',
  description: 'Tender octopus, pickled onion and chimichurri in a soft roll.',
  image: '/img/item/food-item.png',
  price: 24,
  item_kind: 'food',
}
const olives: Item = {
  id: 'olives',
  name: 'Marinated olives',
  image: '',
  description: 'Green olives with citrus peel, rosemary and olive oil.',
  price: 7,
  item_kind: 'food',
}

const menu: Menu = {
  id: 'small-plates',
  name: 'Small plates',
  description: 'Spanish-inspired bites to share around the table.',
  visible: true,
  items: [
    { item_id: 'tortilla', name: 'Tortilla de Patata', description: 'Spanish potato and onion omelette.', price: 12, image: tortilla.image },
    { item_id: 'octopus-roll', name: 'Octopus roll', description: 'Octopus, pickled onion and chimichurri.', price: 24, image: octopus.image },
    { item_id: 'olives', name: 'Marinated olives', description: 'Citrus, rosemary and olive oil.', price: 7 },
  ],
}

const details: Record<string, { item: Item; allergens: string; ingredients: string } | undefined> = {
  tortilla: { item: tortilla, allergens: 'Contains egg.', ingredients: 'Potatoes, eggs, onion, olive oil and sea salt.' },
  'octopus-roll': { item: octopus, allergens: 'Contains molluscs and wheat.', ingredients: 'Octopus, wheat roll, pickled onion and chimichurri.' },
  olives: { item: olives, allergens: 'Allergen information unavailable for this example.', ingredients: 'Green olives, citrus peel, rosemary and olive oil.' },
}

const studySections = [
  { label: 'Standalone Item', slot: 'item' as const },
  { label: 'MenuItem packet', slot: 'packet' as const },
]
const open = ref(false)
const selected = shallowRef<(typeof details)[string]>()

function openItem(id: string) {
  selected.value = details[id]
  open.value = true
}
</script>
