<!-- packages/core/fireux-core/entities/Item/components/Card.vue -->
<template>
  <UPageCard :title="item.name" :description="item.description" :to="to" :class="{ 'item-card--landscape': landscape }">
    <template v-if="landscape || item.image" #header>
      <div v-if="landscape" class="photo-frame photo-frame--card">
        <FirePhoto :src="item.image" loading="lazy" />
      </div>
      <img v-else class="card-photo" loading="lazy" :src="item.image" alt="" width="520" referrerpolicy="no-referrer">
    </template>
    <UBadge v-if="item.item_kind && !$slots.metadata" color="neutral" variant="subtle" :label="item.item_kind" />
    <p v-if="priceLabel">{{ priceLabel }}</p>
    <slot />
    <template v-if="$slots.metadata" #footer>
      <slot name="metadata" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import { formatPrice } from '../../../shared/utils/format-price'
import type { Item } from '../shared/item'

const props = defineProps<{ item: Item; to?: string; currency?: string; landscape?: boolean }>()

const priceLabel = computed(() => formatPrice(props.item.price, props.currency))
</script>

<style scoped>
.item-card--landscape {
  container-type: inline-size;
  overflow: hidden;
  background: var(--ui-bg);
}

.item-card--landscape :deep([data-slot="container"]) { padding: 0; }
.item-card--landscape :deep([data-slot="wrapper"]) { padding: 1px; gap: 0; }
.item-card--landscape :deep([data-slot="header"]) {
  align-self: stretch;
  margin: 0;
}

.item-card--landscape > :deep(a) {
  position: absolute;
  inset: 0;
}

.item-card--landscape :deep(.photo-frame) {
  border-end-start-radius: 0;
  border-end-end-radius: 0;
}

.item-card--landscape :deep([data-slot="body"]),
.item-card--landscape :deep([data-slot="footer"]) {
  padding: .6rem .75rem;
  overflow-wrap: anywhere;
}

.item-card--landscape :deep([data-slot="title"]) { font-size: .9375rem; }
.item-card--landscape :deep([data-slot="description"]) {
  margin-block-start: .2rem;
  font-size: .75rem;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
}

.item-card--landscape :deep([data-slot="footer"]) {
  align-self: stretch;
  margin: auto .75rem 0;
  padding-inline: 0;
  border-block-start: 1px solid var(--ui-border);
}

@container (max-width: 11.5rem) {
  .item-card--landscape :deep([data-slot="title"]) {
    font-size: .875rem;
    line-height: 1.15;
  }

  .item-card--landscape :deep([data-slot="body"]),
  .item-card--landscape :deep([data-slot="footer"]) {
    padding-block: .5rem;
  }

  .item-card--landscape :deep([data-slot="body"]) { min-block-size: 2.95rem; }
  .item-card--landscape :deep([data-slot="description"]) { display: none; }
}
</style>
