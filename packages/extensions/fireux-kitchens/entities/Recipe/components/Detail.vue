<!-- packages/extensions/fireux-kitchens/entities/Recipe/components/Detail.vue -->
<template>
  <article v-if="recipe?.id === props.id">
    <UPageHeader :title="recipe.name" :description="recipe.description">
      <template #headline>
        <RecipePill :recipe="recipe" />
      </template>
    </UPageHeader>
    <UPageBody>
      <h2 v-if="recipe.method.length">Method</h2>
      <ol v-if="recipe.method.length" class="method">
        <li v-for="(step, index) in recipe.method" :key="index">{{ step }}</li>
      </ol>
      <ULink v-if="recipe.source" :to="recipe.source.url" target="_blank" rel="noopener noreferrer">{{ recipe.source.title }}</ULink>
    </UPageBody>
  </article>
  <UEmpty v-else-if="status !== 'pending'" icon="i-lucide-lock-keyhole" title="Recipe unavailable" />
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: recipe, status } = await useRecipe().read(() => props.id)
</script>

<style scoped>
.method {
  display: grid;
  gap: calc(var(--spacing) * 3);
  padding-inline-start: calc(var(--spacing) * 6);
  list-style: decimal;
  max-inline-size: 65ch;
}
</style>
