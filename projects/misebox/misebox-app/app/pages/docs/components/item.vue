<!-- projects/misebox/misebox-app/app/pages/docs/components/item.vue -->
<template>
  <UPage>
    <UPageHeader
      headline="Core · Kitchen example"
      title="Item"
      description="See how Misebox uses the shared FireUX Item contract to present a dish."
    >
      <template #links>
        <UButton to="/docs/components/kitchen/item" label="KitchenItem record" color="neutral" variant="outline" />
      </template>
    </UPageHeader>

    <UPageBody>
      <DocsSection title="Usage">
        <DocsExample :code="detailUsage">
          <ItemDetail :item="item" />
        </DocsExample>
      </DocsSection>

      <DocsSection title="Model">
        <p>Misebox supplies Food as the category in this presentation example. The KitchenItem page documents the record owned by a Kitchen.</p>
        <p>The shared Item contract supports an optional price. The consuming context supplies the currency.</p>
        <DocsCode :code="model" />
      </DocsSection>

      <DocsSection title="Variations">
        <UPageGrid>
          <DocsExample title="Pill">
            <ItemPill :item="item" />
          </DocsExample>
          <DocsExample title="Card">
            <ItemCard :item="item" />
          </DocsExample>
        </UPageGrid>
        <DocsExample title="Detail without an image">
          <ItemDetail :item="{ ...item, image: '' }" />
        </DocsExample>
      </DocsSection>

      <DocsSection title="ItemDetail API">
        <UTable :data="detailProps" aria-label="ItemDetail props" />
      </DocsSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import type { Item } from 'fireux-core/item'
import model from 'fireux-core/item?raw'

definePageMeta({ layout: 'docs' })
useHead({ title: 'Item · Misebox Components' })

const item: Item = {
  id: 'margherita-study',
  name: 'Margherita',
  description: 'Wood-fired pizza with tomato, mozzarella and fresh basil.',
  image: '/img/item/margherita-study.jpg',
  item_kind: 'food',
}

const detailUsage = '<ItemDetail :item="item" />'
const detailProps = [
  { prop: 'item', type: 'Item', required: 'Yes', description: 'The Item to present.' },
  { prop: 'currency', type: 'string', required: 'No', description: 'Supply a currency when the presentation context includes a price.' },
]
</script>
