<!-- packages/extensions/fireux-kitchens/entities/Ingredient/components/Pill.vue -->
<template>
  <span class="record-identity">
    <UAvatar :alt="ingredient.name" size="xl" class="record-monogram" aria-hidden="true" />
    {{ ingredient.name }}
  </span>
</template>

<script setup lang="ts">
import type { IngredientRead } from '../shared/ingredient.model'

defineProps<{ ingredient: IngredientRead }>()
</script>
