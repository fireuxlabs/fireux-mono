<!-- packages/extensions/fireux-businesses/entities/Business/components/Detail.vue -->
<template>
  <UPageHeader v-if="business?.id === props.id" class="record-summary" :description="business.description">
    <template #title>
      <BusinessPill :business="business" />
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: business, error } = await useBusiness().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
if (!business.value) throw createError({ statusCode: 404 })
useHead({ title: () => business.value?.name })
</script>
