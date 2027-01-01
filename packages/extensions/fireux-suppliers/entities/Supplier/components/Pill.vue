<!-- packages/extensions/fireux-suppliers/entities/Supplier/components/Pill.vue -->
<template>
  <span class="record-identity record-pill">
    <UAvatar :src="mounted ? logoSrc : undefined" :alt="supplier.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ supplier.name }}
  </span>
</template>

<script setup lang="ts">
import type { SupplierRead } from '../shared/supplier.model'

defineProps<{ supplier: SupplierRead; logoSrc?: string }>()

// Attach the image error handler before a failed request can hide the initials.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>
