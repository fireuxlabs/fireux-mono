<!-- packages/extensions/fireux-clients/entities/Client/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    :as="{ title: 'h2' }"
    :aria-label="client.name"
    :description="client.description"
    :to="`/clients/${encodeURIComponent(client.id)}`"
    :prefetch="false"
  >
    <template #title>
      <ClientPill :client="client" />
      <UIcon name="i-lucide-arrow-right" class="record-link" aria-hidden="true" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { ClientRead } from '../shared/client.model'

defineProps<{ client: ClientRead }>()
</script>
