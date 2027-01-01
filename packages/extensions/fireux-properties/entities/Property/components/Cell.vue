<!-- packages/extensions/fireux-properties/entities/Property/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card record-cell"
    :as="{ title: 'h2' }"
    :aria-label="property.name"
    :description="property.description"
    :to="to ?? `/properties/${encodeURIComponent(property.id)}`"
    :prefetch="false"
  >
    <template #title>
      <PropertyPill :property="property" :public-logo-src="publicLogoSrc" />
      <span class="record-link" aria-hidden="true"><UIcon name="i-lucide-arrow-up-right" /></span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { PropertyRead } from '../shared/property.model'

defineProps<{ property: PropertyRead; publicLogoSrc?: string; to?: string }>()
</script>
