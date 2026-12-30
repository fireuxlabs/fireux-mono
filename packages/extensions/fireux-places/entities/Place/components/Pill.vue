<!-- packages/extensions/fireux-places/entities/Place/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :alt="place.name" size="sm" aria-hidden="true" />
    {{ place.name }}
  </span>
</template>

<script setup lang="ts">
import type { PlaceRead } from '../shared/place.model'

defineProps<{ place: PlaceRead }>()
</script>
