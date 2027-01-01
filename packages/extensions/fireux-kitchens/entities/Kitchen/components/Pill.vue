<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Pill.vue -->
<template>
  <span class="record-identity record-pill">
    <UAvatar :src="mounted ? publicLogoSrc : undefined" :alt="kitchen.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ kitchen.name }}
  </span>
</template>

<script setup lang="ts">
import type { KitchenRead } from '../shared/kitchen.model'

defineProps<{ kitchen: KitchenRead; publicLogoSrc?: string }>()

// Attach the image error handler before a failed request can hide the initials.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>
