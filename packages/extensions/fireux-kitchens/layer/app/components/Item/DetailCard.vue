<template>
  <CatalogueItemCard :item="catalogueItem" :to="to" :show-image="!to">
    <template v-if="item.item_kind || hasVariants" #default>
      <p v-if="item.item_kind">{{ item.item_kind === 'food' ? 'Food' : 'Drink' }}</p>
      <p v-if="hasVariants">Price varies by choice</p>
    </template>
  </CatalogueItemCard>

  <template v-if="!to">
    <UAlert v-if="item.sellingTermsIssue === 'invalid'" color="warning" variant="subtle" title="Some saved selling terms are invalid." />
    <UPageCard
      v-for="group in item.choice_groups"
      :key="group.id"
      :title="group.name"
      :description="group.pricing === 'full' ? 'Choose one price' : 'Extras added to the price'"
    >
      <p v-if="group.pricing === 'additional'">
        Minimum {{ group.min }} · Maximum {{ group.max ?? 'unlimited' }}
      </p>
      <ul>
        <li v-for="option in group.options" :key="option.id">
          {{ option.label }} · {{ formatItemPrice(option.price, item.currency_code) }}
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
const hasVariants = computed(() => props.item.choice_groups.some(group => group.pricing === 'full'))
const catalogueItem = computed(() => hasVariants.value ? { ...props.item, price: undefined } : props.item)
</script>
