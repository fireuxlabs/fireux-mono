<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :alt="kitchen.name" size="sm" aria-hidden="true" />
    {{ kitchen.name }}
  </span>
</template>

<script setup lang="ts">
import type { KitchenRead } from '../shared/kitchen.model'

defineProps<{ kitchen: KitchenRead }>()
</script>
