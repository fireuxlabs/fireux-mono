<!-- packages/extensions/fireux-suppliers/entities/Supplier/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    :as="{ title: 'h2' }"
    variant="soft"
    :description="supplier.description"
  >
    <template #title>
      <SupplierPill :supplier="supplier" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { SupplierRead } from '../shared/supplier.model'

defineProps<{ supplier: SupplierRead }>()
</script>
