<!-- packages/extensions/fireux-places/entities/Place/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="place.name"
    :description="place.description"
  />
</template>

<script setup lang="ts">
import type { PlaceRead } from '../shared/place.model'

defineProps<{ place: PlaceRead }>()
</script>
