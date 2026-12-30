<!-- packages/extensions/fireux-clients/entities/Client/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="client.name"
    :description="client.description"
    :to="`/clients/${encodeURIComponent(client.id)}`"
    :prefetch="false"
  />
</template>

<script setup lang="ts">
import type { ClientRead } from '../shared/client.model'

defineProps<{ client: ClientRead }>()
</script>
