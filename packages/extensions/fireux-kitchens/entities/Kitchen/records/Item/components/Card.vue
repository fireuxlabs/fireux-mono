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
    <template v-if="item.image" #header>
      <div class="photo-frame photo-frame--card">
        <img class="card-photo" :src="item.image" alt="" loading="lazy" referrerpolicy="no-referrer">
      </div>
    </template>
    <template v-if="!grid" #footer>
      <UIcon class="item-arrow" name="i-lucide-chevron-right" aria-hidden="true" />
    </template>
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
  padding: .875rem .5rem .875rem .375rem;
}

.item-card :deep([data-slot="header"]) {
  align-self: stretch;
}

.photo-frame {
  aspect-ratio: 16 / 9;
}

.item-card--list :deep([data-slot="wrapper"]) {
  flex-direction: row;
  align-items: center;
  gap: .5rem;
}

.item-card--list :deep([data-slot="header"]) {
  align-self: center;
  margin: 0 .5rem 0 0;
  width: 5rem;
}

.item-card--list :deep([data-slot="footer"]) {
  display: flex;
  margin: 0;
  padding: 0;
}

.item-card--list .photo-frame {
  aspect-ratio: 7 / 5;
}

@container (max-width: 32rem) {
  .item-card--list :deep([data-slot="header"]) { width: 3rem; }
  .item-card--list .photo-frame { aspect-ratio: 1; }
}

.item-card:hover {
  background: var(--ui-bg-elevated);
}

.item-arrow {
  color: var(--ui-text-muted);
}
</style>
