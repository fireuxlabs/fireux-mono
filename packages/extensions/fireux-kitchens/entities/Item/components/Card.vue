<!-- packages/extensions/fireux-kitchens/entities/Item/components/Card.vue -->
<template>
  <ULink raw class="record" :to="to">
    <span class="photo-frame photo-frame--card"><FirePhoto :src="item.image" /></span>
    <span class="copy" :class="{ unavailable: !item.available }">
      <strong>{{ item.name }}</strong>
      <span v-if="item.description">{{ item.description }}</span>
    </span>
    <UBadge v-if="!item.available" label="Sold out" color="warning" />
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
  gap: .875rem;
  padding: .75rem .5rem .75rem 0;
  border-radius: calc(2 * var(--ui-radius));
  color: var(--ui-text-toned);
}
.record:hover { background: var(--ui-bg-muted); }
.photo-frame { flex: none; width: 3.875rem; aspect-ratio: 1.05; border-radius: inherit; }
.copy { display: grid; gap: .25rem; min-width: 0; flex: 1; font-size: .9rem; }
strong { font-size: 1rem; font-weight: 600; color: var(--ui-text-highlighted); overflow-wrap: anywhere; }
.copy > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.record:hover strong { text-decoration: underline; text-underline-offset: .18em; }
.unavailable { color: var(--ui-text-muted); }
@container (max-width: 32rem) {
  .record { gap: .65rem; padding-right: 0; }
  .photo-frame { width: 3.25rem; }
  .record > :last-child { display: none; }
  strong { font-size: .925rem; line-height: 1.3; }
}
</style>
