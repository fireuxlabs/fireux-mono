<!-- packages/extensions/fireux-agencies/entities/Agency/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card record-cell"
    :as="{ title: 'h2' }"
    :aria-label="agency.name"
    :description="agency.description"
    :to="to || undefined"
    :prefetch="false"
  >
    <template #title>
      <AgencyPill :agency="agency" :logo-src="logoSrc" />
      <span v-if="to" class="record-link" aria-hidden="true"><UIcon name="i-lucide-arrow-up-right" /></span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { AgencyRead } from '../shared/agency.model'

defineProps<{ agency: AgencyRead; logoSrc?: string; to?: string | false }>()
</script>
