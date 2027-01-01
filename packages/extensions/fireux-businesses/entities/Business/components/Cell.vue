<!-- packages/extensions/fireux-businesses/entities/Business/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card record-cell"
    :as="{ title: 'h2' }"
    :aria-label="business.name"
    :description="business.description"
    :to="to ?? `/businesses/${encodeURIComponent(business.id)}`"
    :prefetch="false"
  >
    <template #title>
      <BusinessPill :business="business" :public-logo-src="publicLogoSrc" />
      <span class="record-link" aria-hidden="true"><UIcon name="i-lucide-arrow-up-right" /></span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { BusinessRead } from '../shared/business.model'

defineProps<{ business: BusinessRead; publicLogoSrc?: string; to?: string }>()
</script>
