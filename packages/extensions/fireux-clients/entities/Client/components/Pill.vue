<!-- packages/extensions/fireux-clients/entities/Client/components/Pill.vue -->
<template>
  <span class="record-identity record-pill">
    <UAvatar :src="mounted ? logoSrc : undefined" :alt="client.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ client.name }}
  </span>
</template>

<script setup lang="ts">
import type { ClientRead } from '../shared/client.model'

defineProps<{ client: ClientRead; logoSrc?: string }>()

// Attach the image error handler before a failed request can hide the initials.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>
