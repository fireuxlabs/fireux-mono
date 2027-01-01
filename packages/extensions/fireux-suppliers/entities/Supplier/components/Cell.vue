<!-- packages/extensions/fireux-suppliers/entities/Supplier/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card record-cell"
    :as="{ title: 'h2' }"
    :aria-label="supplier.name"
    :description="supplier.description"
    :to="to || undefined"
    :prefetch="false"
  >
    <template #title>
      <SupplierPill :supplier="supplier" :logo-src="logoSrc" />
      <span v-if="to" class="record-link" aria-hidden="true"><UIcon name="i-lucide-arrow-up-right" /></span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { SupplierRead } from '../shared/supplier.model'

defineProps<{ supplier: SupplierRead; logoSrc?: string; to?: string | false }>()
</script>
