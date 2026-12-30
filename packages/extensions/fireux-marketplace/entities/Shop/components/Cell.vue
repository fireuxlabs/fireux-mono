<!-- packages/extensions/fireux-marketplace/entities/Shop/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="shop.name"
    :description="shop.description"
  />
</template>

<script setup lang="ts">
import type { ShopRead } from '../shared/shop.model'

defineProps<{ shop: ShopRead }>()
</script>
