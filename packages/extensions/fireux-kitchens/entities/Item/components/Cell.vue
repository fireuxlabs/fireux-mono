<!-- packages/extensions/fireux-kitchens/entities/Item/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :as="{ title: 'h2' }"
    :title="item.name"
    :description="item.description"
    :to="`/kitchens/${encodeURIComponent(kitchenId)}/items/${encodeURIComponent(item.id)}`"
    :prefetch="false"
  >
    <template v-if="item.image" #header>
      <FirePhoto :src="item.image" />
    </template>
    <template #footer>
      <KitchenItemPill :item="item" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { ItemRead } from '../shared/item.model'

defineProps<{ kitchenId: string; item: ItemRead }>()
</script>
