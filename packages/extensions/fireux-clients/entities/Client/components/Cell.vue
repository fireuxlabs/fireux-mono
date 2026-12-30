<!-- packages/extensions/fireux-clients/entities/Client/components/Cell.vue -->
<template>
  <UPageCard
    :to="`/clients/${encodeURIComponent(client.id)}`"
    :prefetch="false"
    :as="{ title: 'h2' }"
    :title="client.name"
  >
    <template #title>
      <span class="record-title">
        <ClientPill :client="client" />
        <UIcon class="record-arrow" name="i-lucide-arrow-right" aria-hidden="true" />
      </span>
    </template>
    <template v-if="client.description" #description>
      <span class="record-summary">{{ client.description }}</span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { ClientRead } from '../shared/client.model'

defineProps<{ client: ClientRead }>()
</script>

<style scoped>
.record-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: calc(var(--spacing) * 3);
}

.record-arrow {
  flex: none;
  color: var(--ui-text-muted);
}

.record-summary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  overflow-wrap: anywhere;
}
</style>
