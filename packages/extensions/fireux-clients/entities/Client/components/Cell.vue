<!-- packages/extensions/fireux-clients/entities/Client/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card record-cell"
    :as="{ title: 'h2' }"
    :aria-label="client.name"
    :description="client.description"
    :to="to ?? `/clients/${encodeURIComponent(client.id)}`"
    :prefetch="false"
  >
    <template #title>
      <ClientPill :client="client" :public-logo-src="publicLogoSrc" />
      <span class="record-link" aria-hidden="true"><UIcon name="i-lucide-arrow-up-right" /></span>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { ClientRead } from '../shared/client.model'

defineProps<{ client: ClientRead; publicLogoSrc?: string; to?: string }>()
</script>
