<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Card.vue -->
<template>
  <article :class="{ grid, selected }">
    <div class="record">
      <span class="photo-frame photo-frame--card"><FirePhoto :src="item.image" /></span>
      <span class="copy">
        <strong>{{ item.name }}</strong>
        <span v-if="item.description">{{ item.description }}</span>
      </span>
      <KitchenItemCategory v-if="selectable || grid" :category="item.category" />
      <button
        v-if="selectable" type="button" class="select" :aria-pressed="selected"
        :aria-label="'Preview ' + item.name" @click="emit('select')"
      />
    </div>
    <NuxtLink :to="to" :aria-label="'Open ' + item.name" :class="{ open: selectable }">
      <UIcon v-show="!grid" name="i-lucide-chevron-right" aria-hidden="true" />
    </NuxtLink>
  </article>
</template>

<script setup lang="ts">
import type { KitchenItem } from '../shared/item.model'

const props = defineProps<{ item: KitchenItem; to: string; grid: boolean; selected?: boolean }>()
const selectable = computed(() => props.selected !== undefined)
const emit = defineEmits<{ select: [] }>()
</script>

<style scoped>
article, .record { position: relative; display: flex; align-items: center; border-radius: calc(2 * var(--ui-radius)); }
.record {
  gap: 1rem;
  flex: 1;
  min-width: 0;
  text-align: left;
  cursor: pointer;
  color: var(--ui-text-toned);
  padding: .5rem .625rem;
}
.select, a:not(.open) { position: absolute; inset: 0; border-radius: inherit; cursor: pointer; }
a { display: flex; justify-content: end; align-items: center; }
.open { width: 2.5rem; height: 2.5rem; justify-content: center; border-radius: var(--ui-radius); }
.open:hover { background: var(--ui-bg-muted); }
article:not(.grid):hover { background: var(--ui-bg-muted); }
article.selected, article.selected:hover { background: var(--ui-bg-elevated); }
.photo-frame { flex: none; width: 3.875rem; aspect-ratio: 1.05; border-radius: inherit; }
.copy { display: grid; gap: .25rem; min-width: 0; flex: 1; font-size: .9rem; }
strong { font-size: 1rem; font-weight: 600; color: var(--ui-text-highlighted); overflow-wrap: anywhere; }
.copy > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.grid .record { display: grid; grid-template-columns: minmax(0, 1fr); padding: 0; gap: .625rem; }
.grid .photo-frame { width: 100%; aspect-ratio: 1.45; }
.grid:is(:hover, :focus-within) strong { text-decoration: underline; }
@container (max-width: 47.5rem) {
  .record { padding-inline: 0 1.25rem; gap: .65rem; }
  .grid .photo-frame { aspect-ratio: 1; }
  .copy { font-size: .83rem; }
}
</style>
