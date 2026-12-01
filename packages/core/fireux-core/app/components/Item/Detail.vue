<template>
  <article>
    <div class="detail-overview" :data-has-image="Boolean(item.image)">
      <img
        v-if="item.image"
        class="detail-photo"
        :src="item.image"
        alt=""
        width="720"
        height="720"
        referrerpolicy="no-referrer"
      >
      <div class="detail-identity">
        <h2 class="detail-title">{{ item.name || 'Unnamed item' }}</h2>
        <p v-if="item.description" class="detail-description">{{ item.description }}</p>
        <p v-if="priceLabel" class="detail-price">{{ priceLabel }}</p>
        <UBadge v-if="item.item_kind" color="neutral" variant="soft" :label="item.item_kind" />
      </div>
    </div>
    <div v-if="$slots.default" class="detail-content">
      <slot />
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Item } from '../../../shared/types/item'

const props = defineProps<{ item: Item; currency?: string }>()
const priceLabel = computed(() => formatItemPrice(props.item.price, props.currency))
</script>

<style scoped src="../../assets/styles/atoms/detail-visuals.css"></style>
<style scoped src="../../assets/styles/organisms/detail-layout.css"></style>
