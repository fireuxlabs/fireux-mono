<!-- packages/extensions/fireux-kitchens/entities/Item/components/Summary.vue -->
<template>
  <article class="summary">
    <FirePhoto v-if="item.image" :src="item.image" :alt="item.name" />
    <div class="copy">
      <UAvatar v-if="!item.image" :alt="item.name" class="record-monogram" size="3xl" aria-hidden="true" />
      <KitchenItemPill :item="item" facts-only />
      <h1>{{ item.name }}</h1>
      <p v-if="item.description">{{ item.description }}</p>
      <slot />
    </div>
  </article>
</template>

<script setup lang="ts">
import type { ItemRead } from '../shared/item.model'

defineProps<{ item: ItemRead }>()
</script>

<style scoped>
.summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  container-type: inline-size;
  overflow: clip;
  border-radius: calc(3 * var(--ui-radius));
  background: var(--ui-bg);
  box-shadow: 0 0 0 1px var(--ui-border), var(--shadow-xs);
}
.photo {
  flex: 1 1 14rem;
  min-width: 0;
  height: auto;
  max-width: 100%;
  max-height: 55svh;
  border-radius: 0;
  aspect-ratio: auto 4 / 5;
  object-fit: contain;
}
.copy {
  flex: 2 1 22rem;
  min-width: 0;
  display: grid;
  align-content: center;
  justify-items: start;
  gap: 1rem;
  padding: clamp(1.25rem, 4cqi, 2rem);
  overflow-wrap: anywhere;
}
h1 { font-size: clamp(1.75rem, 5cqi, 2.5rem); font-weight: 650; line-height: 1.12; letter-spacing: -.035em; }
p { white-space: pre-wrap; color: var(--ui-text-toned); line-height: 1.65; }
</style>
