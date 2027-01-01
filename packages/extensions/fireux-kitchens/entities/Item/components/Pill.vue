<!-- packages/extensions/fireux-kitchens/entities/Item/components/Pill.vue -->
<template>
  <span :class="factsOnly ? 'item-facts' : 'record-identity record-pill'">
    <template v-if="!factsOnly">
      <UAvatar :src="mounted ? item.image : undefined" :alt="item.name" size="xl" class="record-monogram item-photo" aria-hidden="true" />
      <span>{{ item.name }}</span>
    </template>
    <span v-else-if="category">{{ category }}</span>
    <span class="availability" :class="{ available: item.available }">
      {{ item.available ? 'Available' : 'Unavailable' }}
    </span>
  </span>
</template>

<script setup lang="ts">
import { itemCategories, type ItemRead } from '../shared/item.model'

const props = defineProps<{ item: ItemRead; factsOnly?: boolean }>()
const category = computed(() => itemCategories.find(entry => entry.value === props.item.category)?.label)

// Attach the image error handler before a failed request can hide the initials.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>

<style scoped>
.item-facts, .availability {
  display: inline-flex;
  align-items: center;
  gap: calc(2 * var(--spacing));
  font-size: var(--text-xs);
  color: var(--ui-text-toned);
}
.item-facts { flex-wrap: wrap; }
.availability { flex: none; white-space: nowrap; font-weight: 600; }
.available { color: light-dark(var(--ui-color-success-800), var(--ui-color-success-300)); }
.availability::before {
  content: '';
  inline-size: .5em;
  block-size: .5em;
  border-radius: 50%;
  background: currentColor;
}
.record-pill .item-photo :deep(img) { object-fit: cover; }
.record-pill .availability {
  border-inline-start: 1px solid var(--ui-border);
  padding-inline-start: calc(3 * var(--spacing));
}
</style>
