<!-- packages/extensions/fireux-businesses/entities/Enquiry/components/Cell.vue -->
<template>
  <UPageCard class="record-card working-cell enquiry">
    <template #body>
      <div class="row">
        <UAvatar :class="{ 'record-monogram': selected }" :alt="customer?.name" :icon="customer ? undefined : 'i-lucide-user'" size="xl" aria-hidden="true" />
        <div>
          <span class="customer">{{ customer?.name ?? 'Customer unavailable' }}</span>
          <h2>{{ enquiry.subject }}</h2>
          <p v-if="enquiry.next_action">{{ enquiry.next_action }}</p>
          <div class="facts">
            <WorkspaceDate v-if="isActiveEnquiry(enquiry.stage)" :date="enquiry.follow_up_on" :today="today" />
            <EnquiryPill :stage="enquiry.stage" />
          </div>
        </div>
        <button type="button" :aria-label="enquiry.subject" :aria-pressed="selected" @click="$emit('select')">
          <UIcon name="i-lucide-chevron-right" aria-hidden="true" />
        </button>
      </div>
    </template>
  </UPageCard>
</template>

<script setup lang="ts">
import type { CustomerRead } from '../../Customer/shared/customer.model'
import { isActiveEnquiry, type EnquiryRead } from '../shared/enquiry.model'

defineProps<{ enquiry: EnquiryRead; customer?: CustomerRead; selected: boolean; today: string }>()
defineEmits<{ select: [] }>()
</script>

<style scoped>
.row { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: .875rem; align-items: start; }
.customer { font-size: var(--text-sm); color: var(--ui-text-toned); }
.enquiry h2 { line-height: 1.3; font-weight: 600; font-size: var(--text-lg); }
.enquiry p { margin-top: .375rem; white-space: pre-line; color: var(--ui-text-toned); }
.facts { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .875rem; }
@container (width < 28rem) {
  .row { gap: .5rem; }
  .enquiry :deep([data-slot="container"]) { padding: 1rem; }
}
</style>
