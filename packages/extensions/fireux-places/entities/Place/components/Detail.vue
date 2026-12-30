<!-- packages/extensions/fireux-places/entities/Place/components/Detail.vue -->
<template>
  <UPageHeader v-if="place?.id === props.id" class="record-summary" :description="place.description">
    <template #title>
      <PlacePill :place="place" />
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: place, error } = await usePlace().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
if (!place.value) throw createError({ statusCode: 404 })
useHead({ title: () => place.value?.name })
</script>
