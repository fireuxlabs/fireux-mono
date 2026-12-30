<!-- packages/extensions/fireux-clients/entities/Client/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar as="span" :alt="client.name" size="sm" aria-hidden="true" />
    {{ client.name }}
  </span>
</template>

<script setup lang="ts">
import type { ClientRead } from '../shared/client.model'

defineProps<{ client: ClientRead }>()
</script>

<style scoped>
.record-identity {
  display: inline-flex;
  align-items: center;
  gap: calc(var(--spacing) * 3);
  overflow-wrap: anywhere;
}
</style>
