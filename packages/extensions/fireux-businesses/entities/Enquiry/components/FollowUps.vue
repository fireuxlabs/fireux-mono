<!-- packages/extensions/fireux-businesses/entities/Enquiry/components/FollowUps.vue -->
<template>
  <UCard v-if="enquiries && today" class="record-card summary">
    <div class="line">
      <UAvatar icon="i-lucide-calendar" size="xl" class="record-monogram" aria-hidden="true" />
      <div>
        <h2>Follow-ups</h2>
        <p>{{ counts.overdue }} overdue · {{ counts.today }} today</p>
      </div>
      <UButton :to="to" color="neutral" variant="outline" size="xl" label="View due enquiries" trailing-icon="i-lucide-chevron-right" />
    </div>
  </UCard>
</template>

<script setup lang="ts">
import type { CustomerParent } from '../../Customer/composables/useCustomer'
import { workspaceDatePeriod } from 'fireux-workspace/date'
import { isActiveEnquiry } from '../shared/enquiry.model'

const { parent, to } = defineProps<{ parent: CustomerParent; to: string }>()
const { data: enquiries } = useEnquiry(parent).read()
const today = useWorkspaceToday()
const counts = computed(() => {
  const totals = { overdue: 0, today: 0 }
  for (const record of enquiries.value ?? []) {
    if (!isActiveEnquiry(record.stage)) continue
    const period = workspaceDatePeriod(record.follow_up_on, today.value)
    if (period === 'overdue' || period === 'today') totals[period]++
  }
  return totals
})
</script>

<style scoped>
.summary { max-inline-size: 42rem; margin: 1.5rem auto; }
.line { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; }
.line h2 { font-size: var(--text-lg); }
.line p { color: var(--ui-text-toned); }
.line a { margin-inline-start: auto; }
@media (width < 40rem) {
  .line a { width: 100%; justify-content: center; }
}
</style>
