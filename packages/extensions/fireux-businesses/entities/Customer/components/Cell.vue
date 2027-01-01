<!-- packages/extensions/fireux-businesses/entities/Customer/components/Cell.vue -->
<template>
  <UPageCard class="record-card working-cell" :as="{ title: 'h2' }" :description="customer.email || customer.phone">
    <template #title>
      <CustomerPill :customer="customer" />
      <button type="button" :aria-label="customer.name" :aria-pressed="selected" @click="$emit('select')">
        <UIcon name="i-lucide-chevron-right" aria-hidden="true" />
      </button>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { CustomerRead } from '../shared/customer.model'

defineProps<{ customer: CustomerRead; selected: boolean }>()
defineEmits<{ select: [] }>()
</script>
