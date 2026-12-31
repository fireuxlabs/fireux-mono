<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card record-cell"
    :as="{ title: 'h2' }"
    :aria-label="kitchen.name"
    :description="kitchen.description"
    :to="to ?? `/kitchens/${encodeURIComponent(kitchen.id)}`"
    :prefetch="false"
  >
    <template #title>
      <KitchenPill :kitchen="kitchen" :public-logo-src="publicLogoSrc" />
      <UIcon name="i-lucide-arrow-right" class="record-link" aria-hidden="true" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { KitchenRead } from '../shared/kitchen.model'

defineProps<{ kitchen: KitchenRead; publicLogoSrc?: string; to?: string }>()
</script>
