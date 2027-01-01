<!-- packages/extensions/fireux-kitchens/entities/Menu/components/Pill.vue -->
<template>
  <span class="menu-facts">
    <UBadge :color="menu.published ? 'success' : 'neutral'" variant="soft">
      {{ menu.published ? 'Published' : 'Draft' }}
    </UBadge>
    <span>{{ menu.itemCount }} {{ menu.itemCount === 1 ? 'item' : 'items' }}</span>
    <span>{{ menu.sectionCount }} {{ menu.sectionCount === 1 ? 'section' : 'sections' }}</span>
  </span>
</template>

<script setup lang="ts">
import type { MenuRead } from '../shared/menu.model'

defineProps<{ menu: MenuRead }>()
</script>

<style scoped>
.menu-facts {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(var(--spacing) * 2);
  color: var(--ui-text-toned);
  font-size: var(--text-sm);
}
.menu-facts > span { white-space: nowrap; }
</style>
