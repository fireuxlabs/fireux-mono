<!-- packages/extensions/fireux-kitchens/entities/Item/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    :as="{ title: 'h2' }"
    :aria-label="item.name"
    :description="item.description"
    :to="to ?? `/kitchens/${encodeURIComponent(kitchenId)}/items/${encodeURIComponent(item.id)}`"
    :prefetch="false"
  >
    <template v-if="item.image" #header>
      <FirePhoto :src="item.image" />
    </template>
    <template #title>
      {{ item.name }}
      <UIcon name="i-lucide-arrow-right" class="record-link" aria-hidden="true" />
    </template>
    <template #footer>
      <KitchenItemPill :item="item" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { ItemRead } from '../shared/item.model'

defineProps<{ kitchenId: string; item: ItemRead; to?: RouteLocationRaw }>()
</script>
