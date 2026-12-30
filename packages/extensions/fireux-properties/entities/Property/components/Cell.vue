<!-- packages/extensions/fireux-properties/entities/Property/components/Cell.vue -->
<template>
  <UPageCard
    :to="`/properties/${encodeURIComponent(property.id)}`"
    :prefetch="false"
    :as="{ title: 'h2' }"
    :title="property.name"
  >
    <template #title>
      <span class="record-title">
        <PropertyPill :property="property" />
        <UIcon class="record-arrow" name="i-lucide-arrow-right" aria-hidden="true" />
      </span>
    </template>
    <template v-if="property.description" #description>
      <span class="record-summary">{{ property.description }}</span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { PropertyRead } from '../shared/property.model'

defineProps<{ property: PropertyRead }>()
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
