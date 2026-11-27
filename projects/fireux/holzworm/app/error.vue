<template>
  <UApp>
    <UError
      :error="{
        statusCode: error.statusCode,
        statusMessage: error.statusCode === 404
          ? 'Seite nicht gefunden'
          : 'Seite konnte nicht geladen werden',
      }"
      :clear="{ label: 'Zur Startseite' }"
    />
  </UApp>
</template>

<script setup lang="ts">
import type { NuxtError } from 'nuxt/app'

defineProps<{ error: NuxtError }>()
</script>
