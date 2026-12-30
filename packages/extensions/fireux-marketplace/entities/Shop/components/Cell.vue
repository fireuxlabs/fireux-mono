<!-- packages/extensions/fireux-marketplace/entities/Shop/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    variant="soft"
    :as="{ title: 'h2' }"
    :description="shop.description"
  >
    <template #title>
      <ShopPill :shop="shop" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { ShopRead } from '../shared/shop.model'

defineProps<{ shop: ShopRead }>()
</script>
