<!-- projects/templates/fireux-template/app/error.vue -->
<template>
  <UApp>
    <UError :error="error" @clear="clearError({ redirect: '/' })" />
  </UApp>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>
