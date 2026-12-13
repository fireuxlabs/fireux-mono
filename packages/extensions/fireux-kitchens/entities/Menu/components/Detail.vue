<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Detail.vue -->
<template>
  <header class="menu-detail-cover">
    <UIcon class="menu-detail-cover-icon" name="i-lucide-book-open" size="60" aria-hidden="true" />
    <h2 class="title title--editorial">{{ name }}</h2>
    <p v-if="description" class="description menu-detail-description">{{ description }}</p>
  </header>
</template>

<script setup lang="ts">
import type { Menu } from '../server/menu.model'

defineProps<Pick<Menu, 'name' | 'description'>>()
</script>

<style scoped>
.menu-detail-cover {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: start;
  aspect-ratio: 5 / 7;
  padding: clamp(1.75rem, 4vw, 2.5rem);
  padding-block-start: clamp(2.375rem, 5.3vw, 4rem);
  border-radius: calc(var(--ui-radius) * 2.5);
  background: color-mix(in oklab, var(--ui-primary) 24%, var(--ui-bg));
  color: var(--ui-text-highlighted);
}

.menu-detail-cover-icon {
  flex: none;
  margin-block-end: 1.45rem;
  color: color-mix(in oklab, var(--ui-primary) 75%, var(--ui-text));
}

.menu-detail-cover .title {
  font-size: clamp(2.75rem, 22cqi, 4.5rem);
}

.menu-detail-description {
  margin-block-start: 1.75rem;
  color: var(--ui-text-toned);
  overflow-wrap: anywhere;
}
</style>
