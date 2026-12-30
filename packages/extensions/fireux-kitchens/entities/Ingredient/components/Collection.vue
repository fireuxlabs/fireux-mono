<!-- packages/extensions/fireux-kitchens/entities/Ingredient/components/Collection.vue -->
<template>
  <UPageGrid>
    <IngredientCell
      v-for="ingredient in ingredients"
      :key="ingredient.id"
      :ingredient="ingredient"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: ingredients } = await useIngredient().read()
</script>
