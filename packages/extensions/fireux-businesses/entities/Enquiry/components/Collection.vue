<!-- packages/extensions/fireux-businesses/entities/Enquiry/components/Collection.vue -->
<template>
  <WorkspaceWorkingIndex class="enquiries" title="Enquiries" :records="records" :open-record="enquiryTo"
    :locked="focus?.editing"
    :search-text="record => [record.subject, contacts.get(record.customer_id)?.name, record.next_action].join(' ')">
    <template v-if="records || form?.saving" #actions>
      <div class="filters">
        <USelect v-model="stage" aria-label="Stage" color="neutral" size="xl" :items="stages" />
        <USelect v-model="period" aria-label="Follow-up period" color="neutral" size="xl" :items="periods" />
      </div>
      <UModal v-if="customers?.length" title="New enquiry" :dismissible="!form?.saving" :close="!form?.saving">
        <UButton color="neutral" size="xl" icon="i-lucide-plus" label="New enquiry" />
        <template #body="{ close }">
          <EnquiryForm ref="form" :customers="customers" :submit="create" @close="close()" />
        </template>
      </UModal>
    </template>
    <template #cell="{ record, selected, select }">
      <EnquiryCell :enquiry="record" :customer="contacts.get(record.customer_id)" :today="today" :selected="selected" @select="select" />
    </template>
    <template #focus="{ record }">
      <EnquiryInFocus v-if="customers" ref="focus" :key="record.id" :enquiry="record" :customers="customers" :today="today"
        :to="enquiryTo(record.id)" :update="directory.update" />
    </template>
    <UAlert v-if="error || contactError" color="neutral" title="Enquiries unavailable">
      <template #actions><UButton color="neutral" label="Try again" @click="refresh(); refreshContacts()" /></template>
    </UAlert>
    <UProgress v-else-if="!records" aria-label="Loading enquiries" />
    <UEmpty v-else-if="!customers?.length" title="No customers yet" description="Add a customer before recording an enquiry.">
      <template #actions><UButton color="neutral" label="Customers" :to="customersTo" /></template>
    </UEmpty>
    <UEmpty v-else icon="i-lucide-inbox" :title="enquiries?.length ? 'No matching enquiries' : 'No enquiries yet'" />
  </WorkspaceWorkingIndex>
</template>

<script setup lang="ts">
import type { CustomerParent } from '../../Customer/composables/useCustomer'
import { workspaceDatePeriod } from 'fireux-workspace/date'
import { enquiryStages, isActiveEnquiry, type EnquiryCreate } from '../shared/enquiry.model'

const { parent, enquiryTo, customersTo } = defineProps<{
  parent: CustomerParent
  enquiryTo: (id: string) => string
  customersTo: string
}>()
const directory = useEnquiry(parent)
const { data: enquiries, error, refresh } = directory.read()
const { data: customers, error: contactError, refresh: refreshContacts } = useCustomer(parent).read()
const contacts = computed(() => new Map(customers.value?.map(customer => [customer.id, customer])))
const form = useTemplateRef('form')
const focus = useTemplateRef<{ editing: boolean }>('focus')
const today = useWorkspaceToday()
// A midnight rollover must not filter the active editor out of the list.
const filterDate = computed<string>(previous => focus.value?.editing && previous ? previous : today.value)
const stages = ['active', 'all', ...enquiryStages].map(value => ({ value, label: value.charAt(0).toUpperCase() + value.slice(1) }))
const periods = [
  { value: 'all', label: 'All dates' }, { value: 'due', label: 'Due' }, { value: 'today', label: 'Today' },
  { value: 'upcoming', label: 'Upcoming' }, { value: 'unscheduled', label: 'Unscheduled' },
]
const stage = ref('active')
const period = ref(useRoute().query.date === 'due' ? 'due' : 'all')
const records = computed(() => {
  if (!customers.value || !filterDate.value) return
  return enquiries.value?.filter(record => {
    if ((stage.value === 'active' || period.value !== 'all') && !isActiveEnquiry(record.stage)) return false
    if (stage.value !== 'active' && stage.value !== 'all' && record.stage !== stage.value) return false
    const when = workspaceDatePeriod(record.follow_up_on, filterDate.value)
    if (period.value === 'due') return when === 'overdue' || when === 'today'
    return period.value === 'all' || period.value === when
  }).sort((a, b) => (a.follow_up_on ?? 'z').localeCompare(b.follow_up_on ?? 'z') || a.subject.localeCompare(b.subject))
})

async function create(input: EnquiryCreate, signal: AbortSignal) {
  const saved = await directory.create(input, signal)
  if (!signal.aborted) await navigateTo(enquiryTo(saved.id))
}
</script>

<style scoped>
.filters { display: flex; gap: .5rem; }
@container (width < 42rem) {
  .enquiries :deep([data-slot="links"]) { display: contents; }
  .filters { order: 1; width: 100%; }
  .filters > * { flex: 1; }
}
</style>
