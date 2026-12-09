<template>
  <SupplierDetailOperatorPanel :supplier="supplier" />
</template>

<script setup lang="ts">
import type { Supplier } from '../../shared/Supplier.model'
defineProps<{ supplier: Supplier }>()
</script>
