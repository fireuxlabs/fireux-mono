<!-- packages/extensions/fireux-projects/entities/Project/components/Pill.vue -->
<template>
  <UUser
    :to="to"
    :name="project.name"
    :avatar="{ alt: '', icon: 'i-lucide-house' }"
    size="sm"
  />
</template>

<script setup lang="ts">
defineProps<{ project: { name: string }, to?: string }>()
</script>
