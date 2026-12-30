<!-- packages/core/fireux-core/entities/App/components/Cell.vue -->
<template>
  <UPageCard class="record-card" variant="soft">
    <UUser :name="app.name" :description="app.description" :avatar="{ alt: app.name }" size="xl" />
  </UPageCard>
</template>

<script setup lang="ts">
import type { AppRead } from '../shared/app.model'

defineProps<{ app: AppRead }>()
</script>
