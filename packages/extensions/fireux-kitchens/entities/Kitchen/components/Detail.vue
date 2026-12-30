<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Detail.vue -->
<template>
  <UPageHeader v-if="kitchen?.id === props.id" class="record-summary" :description="kitchen.description">
    <template #title>
      <KitchenPill :kitchen="kitchen" />
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: kitchen, error } = await useKitchen().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
if (!kitchen.value) throw createError({ statusCode: 404 })
useHead({ title: () => kitchen.value?.name })
</script>
