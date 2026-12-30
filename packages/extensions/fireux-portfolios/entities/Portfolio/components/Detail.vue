<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Detail.vue -->
<template>
  <UPageHeader v-if="portfolio?.id === props.id" :title="portfolio.name">
    <template #title>
      <PortfolioPill :portfolio="portfolio" />
    </template>
    <template #headline>
      <UButton to="/portfolios" icon="i-lucide-arrow-left" color="neutral" variant="link" label="Portfolios" />
    </template>
    <template v-if="portfolio.description" #description>
      <p class="record-description">{{ portfolio.description }}</p>
    </template>
  </UPageHeader>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string }>()
const { data: portfolio, error } = await usePortfolio().read(() => props.id)
if (error.value) throw createError({ statusCode: error.value.statusCode ?? 500 })
useHead({ title: () => portfolio.value?.name })
</script>

<style scoped>
.record-description {
  max-inline-size: 65ch;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
</style>
