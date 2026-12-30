<!-- packages/extensions/fireux-clients/entities/Client/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :alt="client.name" size="sm" aria-hidden="true" />
    {{ client.name }}
  </span>
</template>

<script setup lang="ts">
import type { ClientRead } from '../shared/client.model'

defineProps<{ client: ClientRead }>()
</script>
