<!-- projects/fireux/lifeguard-community/app/error.vue -->
<template>
  <UApp>
    <UError :error="{ statusCode: error.statusCode, statusMessage: error.statusCode === 404 ? 'Page not found' : 'Page unavailable' }" />
  </UApp>
</template>

<script setup lang="ts">
import type { NuxtError } from 'nuxt/app'

defineProps<{ error: NuxtError }>()
</script>
