<!-- packages/extensions/fireux-portfolios/entities/Portfolio/components/Pill.vue -->
<template>
  <UUser
    :to="to"
    :name="portfolio.name"
    :avatar="{ alt: '', icon: 'i-lucide-house' }"
    size="sm"
  />
</template>

<script setup lang="ts">
defineProps<{ portfolio: { name: string }, to?: string }>()
</script>
