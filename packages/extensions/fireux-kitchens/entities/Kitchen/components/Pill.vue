<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Pill.vue -->
<template>
  <UUser
    :to="to"
    :name="kitchen.name"
    :avatar="{ src: kitchen.identity?.logo, alt: '', icon: 'i-lucide-chef-hat' }"
    size="sm"
  />
</template>

<script setup lang="ts">
import type { Kitchen } from '../shared/kitchen.model'

defineProps<{ kitchen: Kitchen, to?: string }>()
</script>
