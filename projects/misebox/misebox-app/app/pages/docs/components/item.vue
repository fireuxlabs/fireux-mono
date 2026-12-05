<!-- projects/misebox/misebox-app/app/pages/docs/components/item.vue -->
<template>
  <UPage>
    <UPageHeader
      headline="Core"
      title="Item"
      description="The shared FireUX Item contract and its Pill, Card and Detail components."
    />

    <UPageBody>
      <DocsSection title="Usage">
        <DocsExample :code="detailUsage">
          <ItemDetail :item="item" />
        </DocsExample>
      </DocsSection>

      <DocsSection title="Model">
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
  id: 'desk-lamp',
  name: 'Desk lamp',
  description: 'Adjustable reading light.',
  image: '',
}

const detailUsage = '<ItemDetail :item="item" />'
const detailProps = [
  { prop: 'item', type: 'Item', required: 'Yes', description: 'The Item to present.' },
  { prop: 'currency', type: 'string', required: 'No', description: 'Supply a currency when the presentation context includes a price.' },
]
</script>
