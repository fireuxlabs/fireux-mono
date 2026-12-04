<!-- projects/misebox/misebox-app/app/pages/docs/components/item.vue -->
<template>
  <UPage>
    <UPageHeader
      headline="Misebox"
      title="KitchenItem"
      description="A sellable Item owned by a Kitchen, shown here with a local Margherita fixture."
    />

    <UPageBody>
      <DocsSection title="Usage">
        <DocsExample :code="detailUsage">
          <ItemDetail :item="item" :currency="item.currency_code" />
        </DocsExample>
      </DocsSection>

      <DocsSection title="Model">
        <p>KitchenItem extends Core Item with Kitchen classifications and an optional currency code.</p>
        <DocsCode :code="model" />
      </DocsSection>

      <DocsSection title="Variations">
        <UPageGrid>
          <DocsExample title="Pill">
            <ItemPill :item="item" :currency="item.currency_code" />
          </DocsExample>
          <DocsExample title="Card">
            <ItemCard :item="item" :currency="item.currency_code" />
          </DocsExample>
        </UPageGrid>
        <DocsExample title="Detail without an image">
          <ItemDetail :item="{ ...item, image: '' }" :currency="item.currency_code" />
        </DocsExample>
      </DocsSection>

      <DocsSection title="ItemDetail API">
        <UTable :data="detailProps" aria-label="ItemDetail props" />
      </DocsSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import type { KitchenItem } from 'fireux-kitchens/models/item'
import model from 'fireux-kitchens/models/item?raw'

definePageMeta({ layout: 'docs' })
useHead({ title: 'KitchenItem · Misebox Components' })

const item = {
  id: 'margherita-study',
  name: 'Margherita',
  description: 'Wood-fired pizza with tomato, mozzarella and fresh basil.',
  image: '/img/item/margherita-study.jpg',
  item_kind: 'food',
  price: 16,
  currency_code: 'CHF',
} satisfies KitchenItem

const detailUsage = '<ItemDetail :item="item" :currency="item.currency_code" />'
const detailProps = [
  { prop: 'item', type: 'Item', required: 'Yes', description: 'A KitchenItem can be supplied directly.' },
  { prop: 'currency', type: 'string', required: 'No', description: 'Pass the KitchenItem currency code to format its price.' },
]
</script>
