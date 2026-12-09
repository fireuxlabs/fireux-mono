<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Metadata.vue -->
<template>
  <div class="item-metadata">
    <span class="item-classification">{{ classification }}</span>
    <span class="item-availability" :class="{ 'item-availability--available': item.available }">
      {{ item.available ? 'Available' : 'Unavailable' }}
    </span>
  </div>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../shared/item.model'
const props = defineProps<{ item: Pick<KitchenItem, 'item_kind' | 'available'> }>()
const classification = computed(() => {
  const kind = props.item.item_kind
  return kind ? kind.charAt(0).toUpperCase() + kind.slice(1) : 'Unspecified'
})
</script>

<style scoped>
.item-metadata {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  flex-wrap: wrap;
  gap: .25rem .5rem;
  color: var(--ui-text-muted);
  font-size: .75rem;
}

.item-availability {
  display: inline-flex;
  align-items: center;
  gap: .35rem;
  font-weight: 600;
}

.item-availability::before {
  content: '';
  inline-size: .375rem;
  block-size: .375rem;
  border-radius: 50%;
  background: currentColor;
}

.item-availability--available {
  color: var(--ui-color-success-700);
}

:global(.dark .item-availability--available) {
  color: var(--ui-color-success-400);
}
</style>
