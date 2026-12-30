<!-- packages/extensions/fireux-kitchens/entities/Recipe/components/Pill.vue -->
<template>
  <span class="recipe-facts">
    <UBadge v-if="recipe.yield" color="neutral" variant="subtle">{{ recipe.yield.quantity }} {{ recipe.yield.unit }}</UBadge>
    <span>{{ recipe.inputs.length }} {{ recipe.inputs.length === 1 ? 'input' : 'inputs' }}</span>
    <span>{{ recipe.method.length }} {{ recipe.method.length === 1 ? 'step' : 'steps' }}</span>
  </span>
</template>

<script setup lang="ts">
import type { RecipeRead } from '../shared/recipe.model'

defineProps<{ recipe: RecipeRead }>()
</script>

<style scoped>
.recipe-facts {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: calc(var(--spacing) * 2);
  color: var(--ui-text-muted);
}
</style>
