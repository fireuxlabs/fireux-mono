<!-- packages/extensions/fireux-agencies/entities/Agency/components/Pill.vue -->
<template>
  <UUser
    :to="to"
    :name="agency.name"
    :avatar="{ alt: '', icon: 'i-lucide-building-2' }"
    size="sm"
  />
</template>

<script setup lang="ts">
defineProps<{ agency: { name: string }, to?: string }>()
</script>
