<!-- packages/extensions/fireux-agencies/entities/Agency/components/Pill.vue -->
<template>
  <span class="record-identity record-pill">
    <UAvatar :src="mounted ? logoSrc : undefined" :alt="agency.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ agency.name }}
  </span>
</template>

<script setup lang="ts">
import type { AgencyRead } from '../shared/agency.model'

defineProps<{ agency: AgencyRead; logoSrc?: string }>()

// Attach the image error handler before a failed request can hide the initials.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>
