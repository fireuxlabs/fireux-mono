<!-- packages/extensions/fireux-kitchens/entities/Recipe/components/Collection.vue -->
<template>
  <UPageGrid>
    <RecipeCell
      v-for="recipe in recipes"
      :key="recipe.id"
      :recipe="recipe"
    />
  </UPageGrid>
</template>

<script setup lang="ts">
const { data: recipes } = await useRecipe().read()
</script>
