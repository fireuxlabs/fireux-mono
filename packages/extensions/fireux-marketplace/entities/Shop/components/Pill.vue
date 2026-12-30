<!-- packages/extensions/fireux-marketplace/entities/Shop/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :alt="shop.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ shop.name }}
  </span>
</template>

<script setup lang="ts">
import type { ShopRead } from '../shared/shop.model'

defineProps<{ shop: ShopRead }>()
</script>
