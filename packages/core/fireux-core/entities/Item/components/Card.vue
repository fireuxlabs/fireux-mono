<!-- packages/core/fireux-core/entities/Item/components/Card.vue -->
<template>
  <UPageCard :title="item.name" :description="item.description" :to="to">
    <template v-if="item.image" #header>
      <img class="card-photo" loading="lazy" :src="item.image" alt="" width="520" referrerpolicy="no-referrer">
    </template>
    <UBadge v-if="item.item_kind" color="neutral" variant="subtle" :label="item.item_kind" />
    <p v-if="priceLabel">{{ priceLabel }}</p>
    <slot />
  </UPageCard>
</template>

<script setup lang="ts">
import { formatPrice } from '../../../shared/utils/format-price'
import type { Item } from '../shared/item'

const props = defineProps<{ item: Item; to?: string; currency?: string }>()

const priceLabel = computed(() => formatPrice(props.item.price, props.currency))
</script>
