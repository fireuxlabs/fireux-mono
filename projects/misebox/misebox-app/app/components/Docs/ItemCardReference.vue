<template>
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
</template>

<script setup lang="ts">
const usage = '<ItemDetailCard :item="item" currency="CHF" />'

const cardProps = [
  { prop: 'currency', type: 'string', required: 'No', description: 'Currency code supplied by the caller.' },
  { prop: 'item', type: 'Item', required: 'Yes', description: 'The offer to display. Supply its ID and name.' },
  { prop: 'to', type: 'string', required: 'No', description: 'Links the card to a detail route and hides the image in the linked card.' },
]
</script>
