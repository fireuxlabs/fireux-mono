<!-- packages/extensions/fireux-properties/entities/Property/components/Detail.vue -->
<template>
  <UPageHeader v-if="property?.id === props.id" class="record-summary" :description="property.description">
    <template #title>
      <PropertyPill :property="property" />
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: property, error } = await useProperty().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
if (!property.value) throw createError({ statusCode: 404 })
useHead({ title: () => property.value?.name })
</script>
