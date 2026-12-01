<template>
  <UPage>
    <UPageHeader title="Food Item" />
    <UPageBody>
      <DocsComponentsItemDetail />
      <DocsComponentsReference :reference="reference" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import model from 'fireux-kitchens/models/item?raw'

definePageMeta({ layout: 'library' })
useHead({ title: 'Food Item · Misebox Components' })

const usage = '<ItemDetail :item="item" currency="CHF" />'

const cardProps = [
  { prop: 'currency', type: 'string', required: 'No', description: 'Currency code supplied by the caller.' },
  { prop: 'item', type: 'Item', required: 'Yes', description: 'The offer to display. Supply its ID and name.' },
]
const files = [
  'packages/extensions/fireux-kitchens/server/item/item.model.ts',
  'packages/core/fireux-core/app/components/Item/Detail.vue',
]

const reference = { usage, props: cardProps, model, files }
</script>
