<!-- packages/extensions/fireux-businesses/entities/Business/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    :as="{ title: 'h2' }"
    :aria-label="business.name"
    :description="business.description"
    :to="`/businesses/${encodeURIComponent(business.id)}`"
    :prefetch="false"
  >
    <template #title>
      <BusinessPill :business="business" />
      <UIcon name="i-lucide-arrow-right" class="record-link" aria-hidden="true" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { BusinessRead } from '../shared/business.model'

defineProps<{ business: BusinessRead }>()
</script>
