<template>
  <UPage>
    <UPageHeader
      headline="Kitchen extension"
      title="Item"
      description="KitchenItem narrows the Core Item classification to food, drink and merchandise."
    />
    <UPageBody>
      <ItemDetailCard :item="item" />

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
import octopusRollImage from '../../../../../la-tap-berne/public/img/menu/octopus-roll.png'
import kitchenItemModel from 'fireux-kitchens/models/item?raw'

definePageMeta({ layout: 'library' })
useHead({ title: 'Item · Misebox Components' })

const item = {
  id: 'octopus-roll',
  name: 'Octopus roll',
  description: 'Octopus, aioli, pickled red onions and chimichurri in a soft roll, served with fries.',
  image: octopusRollImage,
  price: 24,
  item_kind: 'food',
} satisfies Item

const usage = '<ItemDetailCard :item="item" />'

const cardProps = [
  { prop: 'item', type: 'Item', required: 'Yes', description: 'The offer to display. Supply its ID and name.' },
  { prop: 'to', type: 'string', required: 'No', description: 'Links the card to a detail route and hides the image in the linked card.' },
]
</script>
