<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Collection.vue -->
<template>
  <UPageHeader title="Kitchen Items" :description="kitchenName" />
  <ul v-if="items?.length">
    <li v-for="item in items" :key="item.id">
      <ULink :to="`${basePath}/${encodeURIComponent(item.id)}`">{{ item.name }}</ULink>
      <p v-if="item.description">{{ item.description }}</p>
    </li>
  </ul>
  <p v-else>No Items yet.</p>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../shared/item.model'

defineProps<{ items?: KitchenItem[]; kitchenName?: string; basePath: string }>()
</script>
