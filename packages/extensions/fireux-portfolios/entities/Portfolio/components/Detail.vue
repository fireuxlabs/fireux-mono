<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Detail.vue -->
<template>
  <UPageHeader v-if="portfolio?.id === props.id" class="record-summary" :description="portfolio.description">
    <template #title>
      <PortfolioPill :portfolio="portfolio" />
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: portfolio, error } = await usePortfolio().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
if (!portfolio.value) throw createError({ statusCode: 404 })
useHead({ title: () => portfolio.value?.name })
</script>
