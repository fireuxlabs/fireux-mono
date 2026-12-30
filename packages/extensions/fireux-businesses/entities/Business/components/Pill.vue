<!-- packages/extensions/fireux-businesses/entities/Business/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :alt="business.name" size="sm" aria-hidden="true" />
    {{ business.name }}
  </span>
</template>

<script setup lang="ts">
import type { BusinessRead } from '../shared/business.model'

defineProps<{ business: BusinessRead }>()
</script>
