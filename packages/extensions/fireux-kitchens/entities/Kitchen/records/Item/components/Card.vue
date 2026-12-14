<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Card.vue -->
<template>
  <UPageCard
    class="item-card"
    :class="{ 'item-card--list': !grid }"
    :variant="grid ? 'outline' : 'naked'"
    :title="item.name"
    :description="item.description || undefined"
    :to="to"
  >
    <UIcon v-if="!grid" class="item-arrow" name="i-lucide-chevron-right" aria-hidden="true" />
  </UPageCard>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../shared/item.model'

defineProps<{ item: KitchenItem; to: string; grid: boolean }>()
</script>

<style scoped>
.item-card {
  height: 100%;
  overflow-wrap: anywhere;
}

.item-card--list {
  padding: .875rem 2rem .875rem .375rem;
}

.item-card:hover {
  background: var(--ui-bg-elevated);
}

.item-arrow {
  position: absolute;
  inset-inline-start: calc(100% + .5rem);
  top: 50%;
  translate: 0 -50%;
  color: var(--ui-text-muted);
}
</style>
