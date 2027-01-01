<!-- packages/extensions/fireux-businesses/entities/Customer/components/Collection.vue -->
<template>
  <WorkspaceWorkingIndex title="Customers" :records="customers" :open-record="customerTo"
    :search-text="record => [record.name, record.email, record.phone].join(' ')">
    <template v-if="customers || form?.saving" #actions>
      <UModal title="New customer" :dismissible="!form?.saving" :close="!form?.saving">
        <UButton color="neutral" size="xl" icon="i-lucide-plus" label="New customer" />
        <template #body="{ close }">
          <CustomerForm ref="form" :submit="create" @close="close()" />
        </template>
      </UModal>
    </template>
    <template #cell="{ record, selected, select }">
      <CustomerCell :customer="record" :selected="selected" @select="select" />
    </template>
    <template #focus="{ record }">
      <CustomerInFocus :customer="record" :to="customerTo(record.id)" />
    </template>
    <UProgress v-if="status === 'pending'" aria-label="Loading customers" />
    <UEmpty v-else-if="error?.statusCode === 503" title="Customers are unavailable here" />
    <UAlert v-else-if="error" color="neutral" title="Could not load customers for this workspace.">
      <template #actions><UButton color="neutral" label="Try again" @click="refresh()" /></template>
    </UAlert>
    <UEmpty v-else-if="customers" icon="i-lucide-users" title="No customers yet" />
  </WorkspaceWorkingIndex>
</template>

<script setup lang="ts">
import type { CustomerParent } from '../composables/useCustomer'
import type { CustomerCreate } from '../shared/customer.model'

const { parent, customerTo } = defineProps<{ parent: CustomerParent; customerTo: (id: string) => string }>()
const directory = useCustomer(parent)
const { data: customers, status, error, refresh } = directory.read()
const form = useTemplateRef('form')

async function create(input: CustomerCreate, signal: AbortSignal) {
  const saved = await directory.create(input, signal)
  if (!signal.aborted) await navigateTo(customerTo(saved.id))
}
</script>
