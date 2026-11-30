<template>
  <UPageCard :title="item.name || 'Unnamed item'" :description="item.description">
    <template v-if="to" #title>
      <ULink :to="to">{{ item.name || 'Unnamed item' }}</ULink>
    </template>
    <template v-if="!to && item.image" #header>
      <img :src="item.image" alt="" width="520" referrerpolicy="no-referrer">
    </template>
    <template v-if="item.kind || hasVariants || item.price !== undefined" #footer>
      <p v-if="item.kind">{{ item.kind === 'food' ? 'Food' : 'Drink' }}</p>
      <p v-if="hasVariants">Price varies by choice</p>
      <p v-else-if="item.price !== undefined">{{ priceLabel(item.price) }}</p>
    </template>
  </UPageCard>

  <template v-if="!to">
    <UAlert v-if="item.invalidChoices" color="warning" variant="subtle" title="Some saved choices could not be displayed." />
    <UPageCard
      v-for="group in item.choiceGroups"
      :key="group.id"
      :title="group.name"
      :description="group.pricing === 'full' ? 'Choose one price' : 'Extras added to the price'"
    >
      <p v-if="group.pricing === 'additional'">
        Minimum {{ group.min }} · Maximum {{ group.max ?? 'unlimited' }}
      </p>
      <ul>
        <li v-for="option in group.options" :key="option.id">
          {{ option.label }} · {{ priceLabel(option.price) }}
        </li>
      </ul>
    </UPageCard>
  </template>
</template>

<script setup lang="ts">
import type { InternalApi } from 'nitropack/types'

const props = defineProps<{
  item: InternalApi['/api/kitchen/:id/items/:itemId/detail']['get']['item']
  to?: string
}>()
const hasVariants = computed(() => props.item.choiceGroups.some(group => group.pricing === 'full'))

function priceLabel(price: number) {
  const currency = props.item.currency
  return currency
    ? new Intl.NumberFormat('en-CH', { style: 'currency', currency, currencyDisplay: 'code' }).format(price)
    : `${price.toLocaleString('en-CH')} (currency unspecified)`
}
</script>
