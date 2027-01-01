<!-- packages/extensions/fireux-businesses/entities/Business/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card record-cell"
    :as="{ title: 'h2' }"
    :aria-label="business.name"
    :description="business.description"
    :to="to === false ? undefined : to ?? `/businesses/${encodeURIComponent(business.id)}`"
    :prefetch="false"
  >
    <template #title>
      <BusinessPill :business="business" :logo-src="logoSrc" />
      <span v-if="to !== false" class="record-link" aria-hidden="true"><UIcon name="i-lucide-arrow-up-right" /></span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { BusinessRead } from '../shared/business.model'

const { to = undefined } = defineProps<{ business: BusinessRead; logoSrc?: string; to?: string | false }>()
</script>
