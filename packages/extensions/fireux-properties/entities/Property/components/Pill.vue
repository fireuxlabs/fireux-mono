<!-- packages/extensions/fireux-properties/entities/Property/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar as="span" :alt="property.name" size="sm" aria-hidden="true" />
    {{ property.name }}
  </span>
</template>

<script setup lang="ts">
import type { PropertyRead } from '../shared/property.model'

defineProps<{ property: PropertyRead }>()
</script>

<style scoped>
.record-identity {
  display: inline-flex;
  align-items: center;
  gap: calc(var(--spacing) * 3);
  overflow-wrap: anywhere;
}
</style>
