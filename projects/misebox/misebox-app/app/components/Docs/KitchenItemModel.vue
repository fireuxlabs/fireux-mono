<template>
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
      <li><code>packages/extensions/fireux-kitchens/<wbr>server/item/item.model.ts</code></li>
      <li><code>packages/core/fireux-core/<wbr>app/components/Item/DetailCard.vue</code></li>
    </ul>
  </UCard>
</template>

<script setup lang="ts">
import kitchenItemModel from 'fireux-kitchens/models/item?raw'
</script>
