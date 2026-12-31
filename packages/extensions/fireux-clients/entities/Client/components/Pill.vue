<!-- packages/extensions/fireux-clients/entities/Client/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :src="publicLogoSrc" :alt="client.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ client.name }}
  </span>
</template>

<script setup lang="ts">
import type { ClientRead } from '../shared/client.model'

defineProps<{ client: ClientRead; publicLogoSrc?: string }>()
</script>
