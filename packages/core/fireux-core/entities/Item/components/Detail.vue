<!-- packages/core/fireux-core/entities/Item/components/Detail.vue -->
<template>
  <article>
    <div class="detail-overview">
      <img
        v-if="item.image"
        class="photo"
        :src="item.image"
        alt=""
        width="720"
        height="720"
        referrerpolicy="no-referrer"
      >
      <div v-else class="photo photo-placeholder" aria-hidden="true">
        <UIcon name="i-lucide-image" size="32" />
      </div>
      <div class="detail-identity">
        <h2 class="title">{{ item.name }}</h2>
        <p v-if="item.description" class="description">{{ item.description }}</p>
        <p v-if="priceLabel" class="price">{{ priceLabel }}</p>
        <UBadge v-if="item.item_kind" color="neutral" variant="subtle" :label="item.item_kind" />
      </div>
    </div>
    <div v-if="$slots.default" class="detail-content">
      <slot />
    </div>
  </article>
</template>

<script setup lang="ts">
import { formatPrice } from '../../../shared/utils/format-price'
import type { Item } from '../shared/item'

const props = defineProps<{ item: Item; currency?: string }>()
const priceLabel = computed(() => formatPrice(props.item.price, props.currency))
</script>
