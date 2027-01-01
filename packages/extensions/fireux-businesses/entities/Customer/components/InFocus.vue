<!-- packages/extensions/fireux-businesses/entities/Customer/components/InFocus.vue -->
<template>
  <UCard class="record-card">
    <div class="contact">
      <CustomerPill v-if="!hideHeading" :customer="customer" />
      <div v-if="customer.email"><span>Email</span>{{ customer.email }}</div>
      <div v-if="customer.phone"><span>Phone</span>{{ customer.phone }}</div>
      <p v-if="!customer.email && !customer.phone">No contact details yet.</p>
      <UButton v-if="to" :to="to" :prefetch="false" block color="neutral" size="xl"
        label="Open customer" trailing-icon="i-lucide-arrow-up-right" />
      <slot />
    </div>
  </UCard>
</template>

<script setup lang="ts">
import type { CustomerRead } from '../shared/customer.model'

defineProps<{ customer: CustomerRead; to?: string; hideHeading?: boolean }>()
</script>

<style scoped>
.contact { display: grid; gap: 1.25rem; justify-items: start; }
.contact div span { display: block; font-size: var(--text-sm); color: var(--ui-text-toned); }
</style>
