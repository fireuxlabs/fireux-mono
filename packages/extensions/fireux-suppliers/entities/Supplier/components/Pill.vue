<!-- packages/extensions/fireux-suppliers/entities/Supplier/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :alt="supplier.name" size="sm" aria-hidden="true" />
    {{ supplier.name }}
  </span>
</template>

<script setup lang="ts">
import type { SupplierRead } from '../shared/supplier.model'

defineProps<{ supplier: SupplierRead }>()
</script>
