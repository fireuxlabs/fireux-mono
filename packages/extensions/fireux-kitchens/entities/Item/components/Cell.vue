<!-- packages/extensions/fireux-kitchens/entities/Item/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card working-cell item-cell"
    :aria-label="item.name"
    :to="to === null ? undefined : to ?? `/kitchens/${encodeURIComponent(kitchenId)}/items/${encodeURIComponent(item.id)}`"
    :prefetch="false"
  >
    <template #body>
      <UAvatar :src="mounted ? item.image : undefined" :alt="item.name" class="portrait" aria-hidden="true" />
      <h2>
        {{ item.name }}
        <button v-if="to === null" type="button" :aria-label="item.name" :aria-pressed="selected" @click="$emit('select')">
          <UIcon name="i-lucide-chevron-right" aria-hidden="true" />
        </button>
        <span v-else class="record-link" aria-hidden="true"><UIcon name="i-lucide-arrow-up-right" /></span>
      </h2>
      <p v-if="item.description">{{ item.description }}</p>
      <KitchenItemPill :item="item" facts-only />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { ItemRead } from '../shared/item.model'

defineProps<{ kitchenId: string; item: ItemRead; to?: RouteLocationRaw | null; selected?: boolean }>()
defineEmits<{ select: [] }>()

// Attach the image error handler before a failed request can hide the initials.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
</script>

<style scoped>
.item-cell {
  container-type: inline-size;
  overflow: clip;
  align-self: start;
  --initials-width: clamp(3.25rem, 14cqi, 4rem);
  text-align: start;
  box-shadow: 0 0 0 1px var(--ui-border), var(--shadow-xs);
}

.item-cell :deep([data-slot="container"]) { padding: 0; }
.item-cell :deep([data-slot="body"]) {
  display: flow-root;
  padding-inline: 1rem;
  color: var(--ui-text-toned);
}

.portrait {
  position: relative;
  float: inline-start;
  width: clamp(5.875rem, 31cqi, 8.5rem);
  height: auto;
  aspect-ratio: 4 / 5;
  margin-inline: -1rem 1rem;
  overflow: hidden;
  border-radius: 0 0 var(--ui-radius) 0;
  background: var(--ui-bg-muted);
  color: var(--ui-text-highlighted);
  font-size: var(--text-lg);
}

.portrait :deep(img) { position: absolute; inset: 0; object-fit: cover; }
.item-cell:not(:has(.portrait img)) :deep([data-slot="body"]) {
  padding-inline-start: calc(1rem + var(--initials-width));
}
.portrait:not(:has(img)) {
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  width: var(--initials-width);
  margin: 0;
  aspect-ratio: auto;
  border-radius: 0;
  background: color-mix(in srgb, var(--ui-primary) 13%, var(--ui-bg));
}

.item-cell h2 {
  padding-block-start: .875rem;
  font-size: var(--text-lg);
  line-height: 1.3;
  font-weight: 600;
  color: var(--ui-text-highlighted);
}

.item-cell p { margin-top: .5rem; line-height: 1.5; white-space: pre-line; }
.item-facts { margin-block: .75rem 1rem; }
</style>
