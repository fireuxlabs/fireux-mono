<!-- packages/extensions/fireux-businesses/entities/Business/components/Pill.vue -->
<template>
  <span class="record-identity record-pill">
    <UAvatar :src="mounted ? logoSrc : undefined" :alt="business.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ business.name }}
  </span>
</template>

<script setup lang="ts">
import type { BusinessRead } from '../shared/business.model'

defineProps<{ business: BusinessRead; logoSrc?: string }>()

// Attach the image error handler before a failed request can hide the initials.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>
