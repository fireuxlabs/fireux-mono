hwere where slot can be used
<template>
  <UPage>
    <UPageHeader headline="Core" title="Item" description="The shared contract for a business offer." />
    <UPageBody>
      <UAlert title="Core provides the model" description="FireUX has no universal Item presentation component. Misebox renders its Kitchen Item card." />
      <UCard>
        <template #header><h2>Model and properties</h2></template>
        <pre><code>{{ itemModel.trim() }}</code></pre>
        <p><code>packages/core/fireux-core/shared/types/item.ts</code></p>
      </UCard>
      <UCard>
        <template #header><h2>Example data</h2></template>
        <pre><code>{{ examples }}</code></pre>
        <p>Domains define their own classifications. Currency ownership remains open.</p>
      </UCard>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import itemModel from 'fireux-core/item?raw'

definePageMeta({ layout: 'library' })
useHead({ title: 'Item · FireUX Components' })

const examples = `{ id: 'notebook', name: 'Notebook' }

{
  id: 'desk-lamp',
  name: 'Desk lamp',
  description: 'Adjustable reading light',
  price: 40,
  item_kind: 'lighting',
}`
</script>
