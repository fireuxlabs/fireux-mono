<!-- packages/extensions/fireux-kitchens/entities/Ingredient/components/Detail.vue -->
<template>
  <UPageHeader v-if="ingredient?.id === props.id" class="record-summary" :description="ingredient.description">
    <template #title>
      <IngredientPill :ingredient="ingredient" />
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: ingredient, error } = await useIngredient().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
if (!ingredient.value) throw createError({ statusCode: 404 })
useHead({ title: () => ingredient.value?.name })
</script>
