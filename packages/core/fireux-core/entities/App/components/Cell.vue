<!-- packages/core/fireux-core/entities/App/components/Cell.vue -->
<template>
  <UPageCard
    variant="ghost"
    :title="app.name"
    :description="app.description"
  />
</template>

<script setup lang="ts">
import type { AppRead } from '../shared/app.model'

defineProps<{
  app: AppRead
}>()
</script>
