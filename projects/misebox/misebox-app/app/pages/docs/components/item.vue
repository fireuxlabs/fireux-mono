<!-- projects/misebox/misebox-app/app/pages/docs/components/item.vue -->
<template>
  <UPage>
    <UPageHeader
      headline="Misebox"
      title="KitchenItem"
      description="A Kitchen-owned Record, shown with an illustrative Tortilla de Patata."
    >
      <template #links>
        <UButton to="/docs/components/menu" label="Menu price study" color="neutral" variant="outline" />
      </template>
    </UPageHeader>

    <UPageBody>
      <DocsSection title="Usage">
        <DocsExample :code="detailUsage">
          <ItemDetail :item="item" />
        </DocsExample>
      </DocsSection>

      <DocsSection title="Model">
        <p>KitchenItem extends Core Item with Kitchen classifications and an optional currency code.</p>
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

      <DocsSection title="Previously recorded price">
        <p>{{ formatPrice(previouslyRecordedPrice.amount, previouslyRecordedPrice.currency) }}</p>
        <p>Illustrative historical amount for review.</p>
      </DocsSection>

      <DocsSection title="ItemDetail API">
        <UTable :data="detailProps" aria-label="ItemDetail props" />
      </DocsSection>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import model from 'fireux-kitchens/models/item?raw'
import { previouslyRecordedPrice, tortillaStudy } from '../../../dev/itemStudy'

definePageMeta({ layout: 'docs' })
useHead({ title: 'KitchenItem · Misebox Components' })

const { item } = tortillaStudy

const detailUsage = '<ItemDetail :item="item" />'
const detailProps = [
  { prop: 'item', type: 'Item', required: 'Yes', description: 'A KitchenItem can be supplied directly.' },
  { prop: 'currency', type: 'string', required: 'No', description: 'Supply a currency when the presentation context includes a price.' },
]
</script>
