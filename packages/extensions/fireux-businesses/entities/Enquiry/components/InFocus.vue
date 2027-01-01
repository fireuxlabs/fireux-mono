<!-- packages/extensions/fireux-businesses/entities/Enquiry/components/InFocus.vue -->
<template>
  <UCard class="record-card">
    <div class="focus">
      <div class="line">
        <CustomerPill v-if="customer" :customer="customer" />
        <span v-else>Customer unavailable</span>
        <EnquiryPill :stage="enquiry.stage" />
      </div>
      <template v-if="mode !== 'edit'">
        <h1 v-if="detail">{{ enquiry.subject }}</h1>
        <h3 v-else>{{ enquiry.subject }}</h3>
        <p v-if="enquiry.notes">{{ enquiry.notes }}</p>
      </template>
      <USeparator />
      <p v-if="mode === 'quick' && !detail" role="status">Save or cancel before switching enquiries.</p>
      <EnquiryForm v-if="mode === 'edit' || mode === 'quick'" :customers="customers" :enquiry="enquiry"
        :quick="mode === 'quick'" :submit="save" @close="reset" />
      <template v-else>
        <div class="line">
          <strong>Next action</strong>
          <UButton v-if="update && active && customer" color="neutral" variant="ghost" icon="i-lucide-pencil"
            label="Edit" aria-label="Edit follow-up" :disabled="busy || mode !== 'view'" @click="mode = 'quick'" />
        </div>
        <p>{{ enquiry.next_action || 'No next action recorded.' }}</p>
        <WorkspaceDate v-if="active" :date="enquiry.follow_up_on" :today="today" />
        <WorkspaceDate v-else-if="enquiry.follow_up_on" :date="enquiry.follow_up_on" />
        <USeparator />
        <UAlert v-if="failure" color="error" :title="failure" />
        <template v-if="mode === 'delete'">
          <UButton color="neutral" variant="outline" size="xl" block :disabled="busy" label="Cancel" @click="reset" />
          <UButton color="error" size="xl" block label="Confirm delete" :loading="busy" @click="removeRecord" />
        </template>
        <template v-else>
          <template v-if="update && active && customer">
            <UButton v-if="enquiry.stage === 'open'" color="neutral" block size="xl" icon="i-lucide-check"
              label="Accept work" :disabled="busy" @click="advance('accepted')" />
            <UButton v-else color="neutral" block size="xl" icon="i-lucide-check-check"
              label="Complete work" :disabled="busy" @click="advance('completed')" />
          </template>
          <UButton v-if="to" color="neutral" block variant="outline" size="xl" label="Open enquiry"
            trailing-icon="i-lucide-arrow-up-right" :to="to" :prefetch="false" :disabled="busy" />
          <div v-else-if="update" class="actions">
            <UButton color="neutral" variant="outline" size="lg" label="Edit enquiry" :disabled="busy" @click="mode = 'edit'" />
            <UButton v-if="enquiry.stage === 'open' && customer" color="neutral" variant="ghost" label="Decline"
              :disabled="busy" @click="advance('declined')" />
            <UButton v-if="remove && (enquiry.stage === 'open' || enquiry.stage === 'declined')" color="neutral"
              variant="ghost" label="Delete" :disabled="busy" @click="mode = 'delete'" />
          </div>
        </template>
      </template>
    </div>
  </UCard>
</template>

<script setup lang="ts">
import type { CustomerRead } from '../../Customer/shared/customer.model'
import { isActiveEnquiry, type EnquiryCreate, type EnquiryRead, type EnquiryStage, type EnquiryUpdate } from '../shared/enquiry.model'

const { enquiry, customers, update, remove } = defineProps<{
  enquiry: EnquiryRead
  customers: CustomerRead[]
  today: string
  detail?: boolean
  to?: string
  update?: ReturnType<typeof useEnquiry>['update']
  remove?: () => Promise<void>
}>()
const customer = computed(() => customers.find(record => record.id === enquiry.customer_id))
const active = computed(() => isActiveEnquiry(enquiry.stage))
const mode = ref<'view' | 'quick' | 'edit' | 'delete'>('view')
defineExpose({ editing: computed(() => mode.value === 'quick') })
const failure = ref('')
const busy = ref(false)
const controller = new AbortController()
onBeforeUnmount(() => controller.abort())

function reset() {
  mode.value = 'view'
  failure.value = ''
}

async function save(input: EnquiryCreate, signal: AbortSignal) {
  if (!update) return
  const changes: EnquiryUpdate = {}
  if (mode.value === 'edit') {
    if (input.customer_id !== enquiry.customer_id) changes.customer_id = input.customer_id
    if (input.subject !== enquiry.subject) changes.subject = input.subject
    if (input.notes !== enquiry.notes) changes.notes = input.notes
  }
  if (input.next_action !== enquiry.next_action) changes.next_action = input.next_action
  if (input.follow_up_on !== enquiry.follow_up_on) changes.follow_up_on = input.follow_up_on ?? null
  if (Object.keys(changes).length) await update(enquiry.id, changes, signal)
  reset()
}

async function advance(stage: EnquiryStage) {
  if (!update || busy.value || mode.value !== 'view') return
  busy.value = true
  try {
    await update(enquiry.id, { stage }, controller.signal)
  } catch {
    failure.value = 'Could not change the stage. Reload the enquiry and try again.'
  } finally {
    busy.value = false
  }
}

async function removeRecord() {
  if (!remove || busy.value) return
  busy.value = true
  try {
    await remove()
  } catch {
    failure.value = 'Could not delete. Check for linked records or shared access.'
  } finally {
    busy.value = false
  }
}
</script>

<style scoped>
.focus { display: grid; grid-template-columns: minmax(0, 1fr); justify-items: start; gap: 1rem; }
.focus > * { max-width: 100%; }
.focus :deep(form) { width: 100%; }
.line, .actions { display: flex; flex-wrap: wrap; gap: .75rem; align-items: center; }
.line { width: 100%; justify-content: space-between; }
h3, h1 { font-size: var(--text-2xl); line-height: 1.2; font-weight: 600; }
h1 { font-size: var(--text-3xl); }
p { white-space: pre-line; color: var(--ui-text-toned); }
</style>
