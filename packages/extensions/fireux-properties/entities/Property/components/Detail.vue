<!-- packages/extensions/fireux-properties/entities/Property/components/Detail.vue -->
<template>
  <UPageHeader v-if="property?.id === props.id" :title="property.name">
    <template #title>
      <PropertyPill :property="property" />
    </template>
    <template #headline>
      <UButton to="/properties" icon="i-lucide-arrow-left" color="neutral" variant="link" label="Properties" />
    </template>
    <template v-if="property.description" #description>
      <p class="record-description">{{ property.description }}</p>
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: property, error } = await useProperty().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
useHead({ title: () => property.value?.name })
</script>

<style scoped>
.record-description {
  max-inline-size: 65ch;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
</style>
