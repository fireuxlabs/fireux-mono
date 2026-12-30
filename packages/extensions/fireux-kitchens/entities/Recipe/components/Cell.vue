<!-- packages/extensions/fireux-kitchens/entities/Recipe/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    variant="soft"
    :as="{ title: 'h2' }"
    :title="recipe.name"
    :description="recipe.description"
  >
    <template #footer>
      <RecipePill :recipe="recipe" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { RecipeRead } from '../shared/recipe.model'

defineProps<{ recipe: RecipeRead }>()
</script>
