<!-- projects/fireux/go-qr/app/components/GoQr/Solution/Page.vue -->
<template>
  <UPage>
    <UPageHeader :title="solution.title" :description="solution.description" />
    <UPageBody>
      <slot />
      <div><UButton to="/solutions" variant="link">All solutions</UButton></div>
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import type { GoQrSolution } from '../../../composables/useSolutionInfo'

defineProps<{ solution: GoQrSolution }>()
</script>
