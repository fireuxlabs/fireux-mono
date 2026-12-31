<!-- packages/extensions/fireux-properties/entities/Property/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :src="publicLogoSrc" :alt="property.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ property.name }}
  </span>
</template>

<script setup lang="ts">
import type { PropertyRead } from '../shared/property.model'

defineProps<{ property: PropertyRead; publicLogoSrc?: string }>()
</script>
