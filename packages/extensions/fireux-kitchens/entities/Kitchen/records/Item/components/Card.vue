<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Card.vue -->
<template>
  <article :class="{ grid, selected }">
    <ULink
      raw class="record" :to="selectable ? undefined : to"
      :aria-pressed="selectable ? selected : undefined" @click="selectable && emit('select')"
    >
      <span class="photo-frame photo-frame--card"><FirePhoto :src="item.image" /></span>
      <span class="copy">
        <strong>{{ item.name }}</strong>
        <span v-if="item.description">{{ item.description }}</span>
      </span>
      <KitchenItemCategory v-if="selectable || grid" :category="item.category" />
      <UIcon v-else name="i-lucide-chevron-right" aria-hidden="true" />
    </ULink>
    <UButton
      v-if="selectable" :to="to" :aria-label="'Open ' + item.name" icon="i-lucide-chevron-right"
      color="neutral" size="xl" variant="ghost"
    />
  </article>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../shared/item.model'

const props = defineProps<{ item: KitchenItem; to: string; grid: boolean; selected?: boolean }>()
const selectable = computed(() => props.selected !== undefined)
const emit = defineEmits<{ select: [] }>()
</script>

<style scoped>
article, .record { display: flex; align-items: center; border-radius: calc(2 * var(--ui-radius)); }
.record {
  gap: 1rem;
  flex: 1;
  min-width: 0;
  text-align: left;
  cursor: pointer;
  color: var(--ui-text-toned);
  padding: .5rem .625rem;
}
article:not(.grid):hover { background: var(--ui-bg-muted); }
article.selected, article.selected:hover { background: var(--ui-bg-elevated); }
.photo-frame { flex: none; width: 3.875rem; aspect-ratio: 1.05; border-radius: inherit; }
.copy { display: grid; gap: .25rem; min-width: 0; flex: 1; font-size: .9rem; }
strong { font-size: 1rem; font-weight: 600; color: var(--ui-text-highlighted); overflow-wrap: anywhere; }
.copy > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.grid .record { display: grid; grid-template-columns: minmax(0, 1fr); padding: 0; gap: .625rem; }
.grid .photo-frame { width: 100%; aspect-ratio: 1.45; }
.grid .record:hover strong { text-decoration: underline; }
@container (max-width: 47.5rem) {
  .record { padding-inline: 0; gap: .65rem; }
  .grid .photo-frame { aspect-ratio: 1; }
  .copy { font-size: .83rem; }
}
</style>
