<!-- packages/extensions/fireux-properties/entities/Property/components/Pill.vue -->
<template>
  <span class="record-identity record-pill">
    <UAvatar :src="mounted ? publicLogoSrc : undefined" :alt="property.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ property.name }}
  </span>
</template>

<script setup lang="ts">
import type { PropertyRead } from '../shared/property.model'

defineProps<{ property: PropertyRead; publicLogoSrc?: string }>()

// Attach the image error handler before a failed request can hide the initials.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>
