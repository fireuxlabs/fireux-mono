<!-- packages/extensions/fireux-kitchens/entities/Ingredient/components/Cell.vue -->
<template>
  <UPageCard
    class="record-card"
    variant="soft"
    :as="{ title: 'h2' }"
    :description="ingredient.description"
  >
    <template #title>
      <IngredientPill :ingredient="ingredient" />
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { IngredientRead } from '../shared/ingredient.model'

defineProps<{ ingredient: IngredientRead }>()
</script>
