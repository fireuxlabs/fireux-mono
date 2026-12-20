<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Card.vue -->
<template>
  <ULink raw class="record" :to="to">
    <span class="photo-frame photo-frame--card"><FirePhoto :src="item.image" /></span>
    <span class="copy">
      <strong>{{ item.name }}</strong>
      <span v-if="item.description">{{ item.description }}</span>
    </span>
    <UIcon name="i-lucide-chevron-right" aria-hidden="true" />
  </ULink>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../shared/item.model'

defineProps<{ item: KitchenItem; to: string }>()
</script>

<style scoped>
.record {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: .5rem .625rem;
  border-radius: calc(2 * var(--ui-radius));
  color: var(--ui-text-toned);
}
.record:hover { background: var(--ui-bg-muted); }
.photo-frame { flex: none; width: 3.875rem; aspect-ratio: 1.05; border-radius: inherit; }
.copy { display: grid; gap: .25rem; min-width: 0; flex: 1; font-size: .9rem; }
strong { font-size: 1rem; font-weight: 600; color: var(--ui-text-highlighted); overflow-wrap: anywhere; }
.copy > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
</style>
