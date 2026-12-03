<!-- packages/core/fireux-core/app/components/Item/Pill.vue -->
<template>
  <ULink :as="to ? undefined : 'span'" :to="to" class="item-pill">
    <img v-if="item.image" :src="item.image" alt="" width="32" height="32" loading="lazy" referrerpolicy="no-referrer">
    <span>{{ item.name || 'Unnamed item' }}</span>
    <span v-if="priceLabel" class="item-pill-price">{{ priceLabel }}</span>
    <slot />
  </ULink>
</template>

<script setup lang="ts">
import type { Item } from '../../../shared/types/item'

const props = defineProps<{ item: Item; to?: string; currency?: string }>()
const priceLabel = computed(() => formatItemPrice(props.item.price, props.currency))
</script>

<style scoped>
.item-pill {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  max-width: 100%;
  padding: 0.3rem 0.75rem 0.3rem 0.4rem;
  border: 1px solid var(--ui-border);
  border-radius: 999px;
  color: var(--ui-text-highlighted);
  background: var(--ui-bg);
}

.item-pill img {
  flex: none;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  object-fit: cover;
}

.item-pill-price {
  color: var(--ui-text-muted);
  white-space: nowrap;
}

a.item-pill:hover {
  background: var(--ui-bg-elevated);
}

a.item-pill:focus-visible {
  outline: 2px solid var(--ui-primary);
  outline-offset: 2px;
}
</style>
