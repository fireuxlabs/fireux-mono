<!-- packages/extensions/fireux-places/entities/Place/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    variant="soft"
    :as="{ title: 'h2' }"
    :description="place.description"
  >
    <template #title>
      <PlacePill :place="place" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { PlaceRead } from '../shared/place.model'

defineProps<{ place: PlaceRead }>()
</script>
