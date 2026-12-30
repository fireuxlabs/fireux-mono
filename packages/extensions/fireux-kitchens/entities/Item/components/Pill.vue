<!-- packages/extensions/fireux-kitchens/entities/Item/components/Pill.vue -->
<template>
  <span class="item-facts">
    <UBadge v-if="category" color="neutral" variant="subtle">{{ category }}</UBadge>
    <UBadge :color="item.available ? 'success' : 'neutral'" variant="soft">
      {{ item.available ? 'Available' : 'Unavailable' }}
    </UBadge>
  </span>
</template>

<script setup lang="ts">
import { itemCategories, type ItemRead } from '../shared/item.model'

const props = defineProps<{ item: ItemRead }>()
const category = computed(() => itemCategories.find(entry => entry.value === props.item.category)?.label)
</script>

<style scoped>
.item-facts {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(var(--spacing) * 2);
  color: var(--ui-text-muted);
}
</style>
