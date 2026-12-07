<!-- projects/fireux/fireux-app/app/pages/docs/components/item.vue -->
<template>
  <UPage>
    <UPageHeader
      headline="Core"
      title="Item"
      description="Present an Item at different levels of detail."
    />
    <UPageBody>
      <DocsSection title="Usage">
        <DocsExample :code="usage">
          <ItemDetail :item="item" currency="CHF" />
        </DocsExample>
      </DocsSection>

      <DocsSection title="Variations">
        <UPageGrid>
          <DocsExample title="Pill">
            <ItemPill :item="item" currency="CHF" />
          </DocsExample>
          <DocsExample title="Card">
            <ItemCard :item="item" currency="CHF" />
          </DocsExample>
        </UPageGrid>
        <DocsExample title="Detail without an image">
          <ItemDetail :item="{ ...item, image: '' }" currency="CHF" />
        </DocsExample>
      </DocsSection>

      <DocsSection title="Slots">
        <p>Supply additional content through the default slot. The button is illustrative.</p>
        <DocsExample :code="slotUsage">
          <ItemDetail :item="item" currency="CHF">
            <UButton label="Add to basket" disabled />
          </ItemDetail>
        </DocsExample>
      </DocsSection>

      <DocsSection title="ItemDetail API">
        <h3>Props</h3>
        <UTable :data="detailProps" aria-label="ItemDetail props" />
        <h3>Slots</h3>
        <UTable :data="detailSlots" aria-label="ItemDetail slots" />
      </DocsSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'docs' })

import type { Item } from 'fireux-core/item'

useHead({ title: 'Item · FireUX Components' })

const item: Item = {
  id: 'desk-lamp',
  name: 'Desk lamp',
  image: '/images/demo/desk-lamp.jpg',
  description: 'Adjustable reading light',
  price: 40,
  item_kind: 'lighting',
}

const usage = '<ItemDetail :item="item" currency="CHF" />'
const slotUsage = [
  '<ItemDetail :item="item" currency="CHF">',
  '  <UButton label="Add to basket" disabled />',
  '</ItemDetail>',
].join('\n')

const detailProps = [
  { prop: 'item', type: 'Item', required: 'Yes', description: 'The Item to present.' },
  { prop: 'currency', type: 'string', required: 'No', description: 'Currency code used to format the price.' },
]

const detailSlots = [
  { slot: 'default', description: 'Additional content below the Item details.' },
]
</script>
