<!-- packages/extensions/fireux-businesses/entities/Business/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="business.name"
    :description="business.description"
    :to="`/businesses/${encodeURIComponent(business.id)}`"
    :prefetch="false"
  />
</template>

<script setup lang="ts">
import type { BusinessRead } from '../shared/business.model'

defineProps<{ business: BusinessRead }>()
</script>
