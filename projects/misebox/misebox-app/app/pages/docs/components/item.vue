<template>
  <UPage>
    <UPageHeader
      headline="Kitchen extension"
      title="Item"
      description="KitchenItem narrows the Core Item classification to food, drink and merchandise."
    />
    <UPageBody>
      <UPageGrid as="section" aria-label="Item previews">
        <section v-for="example in examples" :key="example.item.id">
          <h2>{{ example.label }}</h2>
          <ItemDetailCard :item="example.item" />
        </section>
      </UPageGrid>

      <UCard>
        <template #header>
          <h2>Usage</h2>
        </template>
        <pre><code>{{ usage }}</code></pre>
      </UCard>

      <UCard>
        <template #header>
          <h2>Props</h2>
        </template>
        <UTable :data="cardProps" />
      </UCard>

      <UCard>
        <template #header>
          <h2>KitchenItem model</h2>
        </template>
        <pre><code>{{ kitchenItemModel.trim() }}</code></pre>
      </UCard>

      <UCard>
        <template #header>
          <h2>Source files</h2>
        </template>
        <ul>
          <li><code>packages/extensions/fireux-kitchens/<wbr>layer/server/item/item.model.ts</code></li>
          <li><code>packages/extensions/<wbr>fireux-kitchens/layer/<wbr>app/components/Item/DetailCard.vue</code></li>
        </ul>
      </UCard>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import type { Item } from 'fireux-core/item'
import kitchenItemModel from 'fireux-kitchens/models/item?raw'

definePageMeta({ layout: 'library' })
useHead({ title: 'Item · Misebox Components' })

const examples = [
  { label: 'Name only', item: { id: 'coffee', name: 'Coffee' } },
  { label: 'Description', item: { id: 'sourdough', name: 'Sourdough', description: 'A slow-fermented loaf with a crisp crust.' } },
  { label: 'Price', item: { id: 'flatbread', name: 'Flatbread', price: 12.5 } },
  { label: 'Classification', item: { id: 'tote-bag', name: 'House espresso', item_kind: 'drink' } },
] satisfies { label: string; item: Item }[]

const usage = `<ItemDetailCard
  :item="{ id: 'coffee', name: 'Coffee' }"
/>`

const cardProps = [
  { prop: 'item', type: 'Item', required: 'Yes', description: 'The offer to display. Supply its ID and name.' },
  { prop: 'to', type: 'string', required: 'No', description: 'Links the card to a detail route and hides the image in the linked card.' },
]
</script>
