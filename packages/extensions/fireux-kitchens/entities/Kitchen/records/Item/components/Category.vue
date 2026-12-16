<!-- packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/components/Category.vue -->
<template>
  <span class="category" :data-category="category">
    <span class="marker" aria-hidden="true">
      <UIcon v-if="checked" name="i-lucide-check" />
      <i v-else />
    </span>
    {{ itemCategories.find(option => option.value === category)?.label ?? 'Uncategorised' }}
  </span>
</template>

<script setup lang="ts">
import { itemCategories, type ItemCategory } from '../shared/item.model'

defineProps<{ category?: ItemCategory; checked?: boolean }>()
</script>

<style scoped>
.category {
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  font-size: .85rem;
  font-weight: 500;
}
.marker { display: grid; place-items: center; width: .875rem; }
i { outline: 1px solid color-mix(in srgb, currentColor 40%, transparent); background: var(--ui-text-muted); width: .52rem; height: .52rem; border-radius: 50%; }
[data-category=food] i { background: light-dark(#ac592e, #ecaa77); }
[data-category=drink] i { background: light-dark(#427c9c, #92c6e1); }
[data-category=merchandise] i { background: light-dark(#865ba4, #d2ace5); }
@container (max-width: 28rem) {
  .marker { width: .65rem; }
  .category { gap: .25rem; font-size: .78rem; }
}
</style>
