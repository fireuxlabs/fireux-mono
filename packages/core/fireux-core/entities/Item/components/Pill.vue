<!-- packages/core/fireux-core/entities/Item/components/Pill.vue -->
<template>
  <ULink :as="to ? undefined : 'span'" :to="to" raw class="record-pill" :class="{ 'record-pill--crop': crop }">
    <img v-if="item.image" :src="item.image" alt="" width="32" height="32" loading="lazy" referrerpolicy="no-referrer">
    <span>{{ item.name }}</span>
    <span v-if="priceLabel" class="record-pill-value">{{ priceLabel }}</span>
    <slot />
  </ULink>
</template>

<script setup lang="ts">
import { formatPrice } from '../../../shared/utils/format-price'
import type { Item } from '../shared/item'

const props = defineProps<{ item: Item; to?: string; currency?: string; crop?: boolean }>()
const priceLabel = computed(() => formatPrice(props.item.price, props.currency))
</script>
