<template>
  <UPage>
    <UPageHeader headline="Core" title="Item" description="The shared contract for a business offer." />
    <UPageBody>
      <ItemDetailCard :item="item" currency="CHF" />
      <UCard>
        <template #header><h2>Model and properties</h2></template>
        <pre><code>{{ itemModel.trim() }}</code></pre>
        <p><code>packages/core/fireux-core/shared/types/item.ts</code></p>
      </UCard>
      <UCard>
        <template #header><h2>Usage</h2></template>
        <pre><code>{{ usage }}</code></pre>
        <p>Domains define their own classifications. Currency ownership remains open.</p>
      </UCard>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import itemModel from 'fireux-core/item?raw'

definePageMeta({ layout: 'library' })
useHead({ title: 'Item · FireUX Components' })

const item = {
  id: 'desk-lamp',
  name: 'Desk lamp',
  description: 'Adjustable reading light',
  price: 40,
  item_kind: 'lighting',
}

const usage = '<ItemDetailCard :item="item" currency="CHF" />'
</script>
