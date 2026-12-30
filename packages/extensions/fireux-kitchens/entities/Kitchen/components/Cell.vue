<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="kitchen.name"
    :description="kitchen.description"
    :to="`/kitchens/${encodeURIComponent(kitchen.id)}`"
    :prefetch="false"
  />
</template>

<script setup lang="ts">
import type { KitchenRead } from '../shared/kitchen.model'

defineProps<{ kitchen: KitchenRead }>()
</script>
