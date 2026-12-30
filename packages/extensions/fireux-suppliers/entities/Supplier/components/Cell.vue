<!-- packages/extensions/fireux-suppliers/entities/Supplier/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="supplier.name"
    :description="supplier.description"
  />
</template>

<script setup lang="ts">
import type { SupplierRead } from '../shared/supplier.model'

defineProps<{ supplier: SupplierRead }>()
</script>
