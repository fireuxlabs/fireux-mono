<!-- packages/extensions/fireux-businesses/entities/Enquiry/components/Pill.vue -->
<template>
  <UBadge class="stage" variant="soft" :color="stage === 'accepted' || stage === 'completed' ? 'success' : 'neutral'">
    {{ stage[0]?.toUpperCase() }}{{ stage.slice(1) }}
  </UBadge>
</template>

<script setup lang="ts">
import type { EnquiryStage } from '../shared/enquiry.model'

defineProps<{ stage: EnquiryStage }>()
</script>

<style scoped>
.stage { color: var(--ui-text-highlighted); }
</style>
