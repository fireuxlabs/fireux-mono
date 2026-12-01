<template>
  <article>
    <div class="item-detail-overview" :data-has-image="Boolean(item.image)">
      <img
        v-if="item.image"
        class="item-detail-photo"
        :src="item.image"
        alt=""
        width="720"
        height="720"
        referrerpolicy="no-referrer"
      >
      <div class="item-detail-identity">
        <UBadge v-if="item.item_kind" color="neutral" variant="soft" :label="item.item_kind" />
        <h2>{{ item.name || 'Unnamed item' }}</h2>
        <p v-if="item.description" class="item-detail-description">{{ item.description }}</p>
        <p v-if="priceLabel" class="item-detail-price">{{ priceLabel }}</p>
      </div>
    </div>
    <div v-if="$slots.default" class="item-detail-content">
      <slot />
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Item } from '../../../shared/types/item'

const props = defineProps<{ item: Item; currency?: string }>()
const priceLabel = computed(() => formatItemPrice(props.item.price, props.currency))
</script>

<style scoped>
.item-detail-overview {
  display: grid;
  gap: clamp(1.5rem, 5vw, 4rem);
  align-items: center;
}

.item-detail-photo {
  width: 100%;
  max-width: 44rem;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: center;
  border-radius: var(--ui-radius);
}

.item-detail-identity {
  display: grid;
  justify-items: start;
  gap: 1rem;
}

.item-detail-identity h2 {
  font-size: clamp(2rem, 5vw, 4rem);
  font-weight: 650;
  line-height: 1.05;
  letter-spacing: -0.035em;
  overflow-wrap: anywhere;
}

.item-detail-description {
  color: var(--ui-text-muted);
  font-size: 1.125rem;
  line-height: 1.6;
}

.item-detail-price {
  font-size: 1.5rem;
  font-weight: 600;
}

.item-detail-content {
  display: grid;
  gap: 1rem;
  margin-block-start: 2rem;
}

@media (min-width: 48rem) {
  .item-detail-overview[data-has-image='true'] {
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.85fr);
  }
}
</style>
