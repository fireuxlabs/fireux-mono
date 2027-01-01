<!-- packages/extensions/fireux-businesses/entities/Customer/components/Pill.vue -->
<template>
  <span class="record-identity record-pill">
    <UAvatar :alt="customer.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ customer.name }}
  </span>
</template>

<script setup lang="ts">
import type { CustomerRead } from '../shared/customer.model'

defineProps<{ customer: CustomerRead }>()
</script>
