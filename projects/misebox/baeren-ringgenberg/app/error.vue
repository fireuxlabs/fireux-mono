<!-- projects/misebox/baeren-ringgenberg/app/error.vue -->
<!-- Concurrent edit — 2026-07-21 12:17 CEST — Cleanbox-to-Werkbox app migration: preserve the canonical Richies error boundary. -->
<template>
  <UApp>
    <UError :error="{ statusCode: error.statusCode, statusMessage: error.statusCode === 404 ? 'Page not found' : 'Page unavailable' }" />
  </UApp>
</template>

<script setup lang="ts">
import type { NuxtError } from 'nuxt/app'

defineProps<{
  error: NuxtError
}>()
</script>
