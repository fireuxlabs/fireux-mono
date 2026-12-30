<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Cell.vue -->
<template>
  <UPageCard
    :to="`/kitchens/${encodeURIComponent(kitchen.id)}`"
    :prefetch="false"
    :as="{ title: 'h2' }"
    :title="kitchen.name"
  >
    <template #title>
      <span class="record-title">
        <KitchenPill :kitchen="kitchen" />
        <UIcon class="record-arrow" name="i-lucide-arrow-right" aria-hidden="true" />
      </span>
    </template>
    <template v-if="kitchen.description" #description>
      <span class="record-summary">{{ kitchen.description }}</span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { KitchenRead } from '../shared/kitchen.model'

defineProps<{ kitchen: KitchenRead }>()
</script>

<style scoped>
.record-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: calc(var(--spacing) * 3);
}

.record-arrow {
  flex: none;
  color: var(--ui-text-muted);
}

.record-summary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  overflow-wrap: anywhere;
}
</style>
