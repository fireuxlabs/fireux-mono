<!-- packages/extensions/fireux-properties/entities/Property/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="property.name"
    :description="property.description"
    :to="`/properties/${encodeURIComponent(property.id)}`"
    :prefetch="false"
  />
</template>

<script setup lang="ts">
import type { PropertyRead } from '../shared/property.model'

defineProps<{ property: PropertyRead }>()
</script>
