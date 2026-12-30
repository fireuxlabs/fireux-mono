<!-- packages/extensions/fireux-suppliers/src/runtime/supplier/components/Detail/Index.vue -->
<template>
  <article>
    <SupplierDetailHeader :supplier="supplier" :place="place" />
    <SupplierDetailCatalogue :supplier="supplier" />
    <SupplierDetailDeliveryAreas :supplier="supplier" />
    <SupplierDetailAdmin :supplier="supplier" />
  </article>
</template>

<script setup lang="ts">
import type { Supplier } from '../../../../../entities/Supplier/shared/supplier.model'
import type { Place } from 'fireux-places/runtime/place/models/place.model'
defineProps<{ supplier: Supplier; place: Place }>()
</script>
