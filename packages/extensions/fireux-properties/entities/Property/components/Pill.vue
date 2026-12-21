<!-- packages/extensions/fireux-properties/entities/Property/components/Pill.vue -->
<template>
  <UUser
    :to="to"
    :name="property.name"
    :avatar="{ alt: '', icon: 'i-lucide-house' }"
    size="sm"
  />
</template>

<script setup lang="ts">
defineProps<{ property: { name: string }, to?: string }>()
</script>
