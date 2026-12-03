<!-- packages/core/fireux-core/app/components/Item/Card.vue -->
<template>
  <UPageCard :title="item.name || 'Unnamed item'" :description="item.description" :to="to">
    <template v-if="item.image" #header>
      <img class="item-card-photo" loading="lazy" :src="item.image" alt="" width="520" referrerpolicy="no-referrer">
    </template>
    <UBadge v-if="item.item_kind" color="neutral" variant="subtle" :label="item.item_kind" />
    <p v-if="priceLabel">{{ priceLabel }}</p>
    <slot />
  </UPageCard>
</template>

<script setup lang="ts">
import type { Item } from '../../../shared/types/item'

const props = defineProps<{ item: Item; to?: string; currency?: string }>()

const priceLabel = computed(() => formatItemPrice(props.item.price, props.currency))
</script>

<style scoped>
.item-card-photo {
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center;
  border-radius: var(--ui-radius);
}
</style>
