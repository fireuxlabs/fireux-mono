<template>
  <UPageCard :title="item.name || 'Unnamed item'" :description="item.description" :to="to">
    <template v-if="!to && item.image" #header>
      <img :src="item.image" alt="" width="520" referrerpolicy="no-referrer">
    </template>
    <UBadge v-if="item.item_kind" color="neutral" variant="subtle" :label="item.item_kind" />
    <p v-if="item.price !== undefined">Recorded price {{ item.price }}</p>
  </UPageCard>
</template>

<script setup lang="ts">
import type { Item } from '../../../../../../core/fireux-core/shared/types/item'

defineProps<{ item: Item; to?: string }>()
</script>
