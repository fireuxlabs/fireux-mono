<!-- packages/extensions/fireux-businesses/entities/Customer/components/Detail.vue -->
<template>
  <section class="customer">
    <UButton :to="backTo" color="neutral" variant="ghost" icon="i-lucide-arrow-left" label="Customers" />
    <UProgress v-if="status === 'pending'" aria-label="Loading customer" />
    <UAlert v-else-if="error" color="neutral" title="Customer unavailable">
      <template #actions><UButton color="neutral" label="Try again" @click="refresh()" /></template>
    </UAlert>
    <template v-else-if="customer?.id === id">
      <UPageHeader class="record-summary">
        <template #title><CustomerPill :customer="customer" /></template>
      </UPageHeader>
      <UCard v-if="mode === 'edit'">
        <CustomerForm :customer="customer" :submit="update" @close="mode = 'view'" />
      </UCard>
      <CustomerInFocus v-else :customer="customer" hide-heading>
        <UAlert v-if="failure" color="error" :title="failure" />
        <div v-if="mode === 'delete'" class="actions">
          <UButton color="neutral" variant="outline" size="xl" label="Cancel" :disabled="deleting" @click="reset" />
          <UButton color="error" size="xl" label="Confirm delete" :loading="deleting" @click="remove" />
        </div>
        <div v-else class="actions">
          <UButton color="neutral" size="xl" icon="i-lucide-pencil" label="Edit" @click="mode = 'edit'" />
          <UButton v-if="related && !related.length" color="neutral" variant="outline" size="xl" label="Delete" @click="mode = 'delete'" />
        </div>
      </CustomerInFocus>
      <template v-if="mode === 'view'">
        <div class="actions">
          <h2>Enquiries</h2>
          <UModal title="New enquiry" :dismissible="!form?.saving" :close="!form?.saving">
            <UButton color="neutral" size="xl" icon="i-lucide-plus" label="New enquiry" />
            <template #body="{ close }">
              <EnquiryForm v-if="customer" ref="form" :customers="[customer]" :submit="createEnquiry" @close="close()" />
            </template>
          </UModal>
        </div>
        <UAlert v-if="enquiryError" color="neutral" title="Enquiries unavailable">
          <template #actions><UButton color="neutral" label="Try again" @click="retry()" /></template>
        </UAlert>
        <UProgress v-else-if="!related" aria-label="Loading enquiries" />
        <UEmpty v-else-if="!related.length" title="No enquiries yet" />
        <UPageList v-else>
          <UPageCard v-for="record in related" :key="record.id" :title="record.subject"
            :description="record.next_action" :to="enquiryTo(record.id)" :prefetch="false">
            <template #footer>
              <EnquiryPill :stage="record.stage" />
              <WorkspaceDate v-if="isActiveEnquiry(record.stage)" :date="record.follow_up_on" :today="today" />
            </template>
          </UPageCard>
        </UPageList>
      </template>
    </template>
  </section>
</template>

<script setup lang="ts">
import type { CustomerParent } from '../composables/useCustomer'
import type { CustomerCreate, CustomerUpdate } from '../shared/customer.model'
import { isActiveEnquiry, type EnquiryCreate } from '../../Enquiry/shared/enquiry.model'

const { id, parent, backTo, enquiryTo } = defineProps<{
  id: string
  parent: CustomerParent
  backTo: string
  enquiryTo: (id: string) => string
}>()
const directory = useCustomer(parent)
const { data: customer, status, error, refresh } = directory.read(() => id)
const enquiries = useEnquiry(parent)
const { data: records, error: enquiryError, refresh: retry } = enquiries.read()
const related = computed(() => records.value?.filter(record => record.customer_id === id))
const today = useWorkspaceToday()
const form = useTemplateRef('form')
const mode = ref<'view' | 'edit' | 'delete'>('view')
const failure = ref('')
const deleting = ref(false)
const controller = new AbortController()
onBeforeUnmount(() => controller.abort())

async function createEnquiry(input: EnquiryCreate, signal: AbortSignal) {
  const saved = await enquiries.create(input, signal)
  if (!signal.aborted) await navigateTo(enquiryTo(saved.id))
}

function reset() {
  failure.value = ''
  mode.value = 'view'
}

async function update(input: CustomerCreate, signal: AbortSignal) {
  const changes: CustomerUpdate = {}
  for (const key of ['name', 'email', 'phone'] as const) {
    if (input[key] !== (customer.value?.[key] ?? '')) changes[key] = input[key]
  }
  if (Object.keys(changes).length) await directory.update(id, changes, signal)
  reset()
}

async function remove() {
  if (deleting.value) return
  deleting.value = true
  try {
    await directory.delete(id, controller.signal)
    if (!controller.signal.aborted) await navigateTo(backTo)
  } catch (cause) {
    failure.value = (cause as { statusCode?: number }).statusCode === 409
      ? 'This customer has linked records or the workspace is shared.'
      : 'Could not delete this customer.'
  } finally {
    deleting.value = false
  }
}
</script>

<style scoped>
.customer { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; max-width: 40rem; margin: auto; }
.customer > a { justify-self: start; }
.actions { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; }
.actions h2 { margin-inline-end: auto; font-weight: 600; font-size: var(--text-xl); }
</style>
