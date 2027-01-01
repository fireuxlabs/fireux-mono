<!-- packages/extensions/fireux-clients/entities/Client/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card record-cell"
    :as="{ title: 'h2' }"
    :aria-label="client.name"
    :description="client.description"
    :to="to === false ? undefined : to ?? `/clients/${encodeURIComponent(client.id)}`"
    :prefetch="false"
  >
    <template #title>
      <ClientPill :client="client" :logo-src="logoSrc" />
      <span v-if="to !== false" class="record-link" aria-hidden="true"><UIcon name="i-lucide-arrow-up-right" /></span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { ClientRead } from '../shared/client.model'

const { to = undefined } = defineProps<{ client: ClientRead; logoSrc?: string; to?: string | false }>()
</script>
