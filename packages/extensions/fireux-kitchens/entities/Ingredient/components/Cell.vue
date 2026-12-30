<!-- packages/extensions/fireux-kitchens/entities/Ingredient/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="ingredient.name"
    :description="ingredient.description"
  />
</template>

<script setup lang="ts">
import type { IngredientRead } from '../shared/ingredient.model'

defineProps<{ ingredient: IngredientRead }>()
</script>
