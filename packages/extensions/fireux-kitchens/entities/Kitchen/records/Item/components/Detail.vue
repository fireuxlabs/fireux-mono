<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Detail.vue -->
<template>
  <UPageHeader v-if="item" :title="item.name" :description="item.description" />
</template>

<script setup lang="ts">
import type { KitchenItem } from '../shared/item.model'

defineProps<{ item?: KitchenItem }>()
</script>
