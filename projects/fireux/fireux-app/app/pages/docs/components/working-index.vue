<!-- projects/fireux/fireux-app/app/pages/docs/components/working-index.vue -->
<template>
  <UPage>
    <UPageHeader title="Working Index" description="Select a record to inspect it beside the list. In a narrow space, the same content opens in a drawer.">
      <template #links>
        <UButton label="Business" to="/docs/components/business" icon="i-lucide-arrow-left" color="neutral" variant="outline" />
      </template>
    </UPageHeader>
    <UPageBody>
      <DocsSection title="WorkspaceWorkingIndex">
        <p>These fictional enquiries use 16 September 2026 as <code>today</code>. Compare overdue work, an unscheduled visit and a completed order.</p>
        <DocsExample :code="indexCode">
          <WorkspaceWorkingIndex class="example-index" title="Enquiries" :records="enquiries" contained>
            <template #cell="{ record, selected, select }">
              <EnquiryCell :enquiry="record" :customer="contacts.get(record.customer_id)" :today="today"
                :selected="selected" @select="select" />
            </template>
            <template #focus="{ record }">
              <EnquiryInFocus :key="record.id" :enquiry="record" :customers="customers" :today="today" />
            </template>
          </WorkspaceWorkingIndex>
        </DocsExample>
      </DocsSection>
      <DocsSection title="Search the list">
        <p>The contained preview keeps search hidden. For a searchable index, replace <code>contained</code> with this binding.</p>
        <DocsCode :code="searchCode" />
        <p><code>searchText(record)</code> combines the subject, customer name and next action.
          Search runs locally after any filters and preserves the order of the supplied records.</p>
        <p>In the fictional list, <code>mira</code> would show <strong>1 of 3</strong> and <code>airport</code> would show <strong>No matches</strong>.
          Clear the search or press <kbd>Escape</kbd> to restore the list without resetting filters.</p>
      </DocsSection>
      <DocsSection title="Props and slots">
        <p>Supply a <code>title</code> and <code>records</code> with stable IDs. Use <code>contained</code> to keep the drawer inside the example.</p>
        <p><code>#cell</code> receives the record, its selection state and the <code>select</code> callback. <code>EnquiryCell</code> gets the matching contact from a local map.</p>
        <p><code>#focus</code> receives the selected record. <code>EnquiryInFocus</code> uses the same contacts. Leave out <code>to</code>, <code>update</code> and <code>remove</code> for a read-only preview.</p>
      </DocsSection>
      <UPageCard title="Your enquiries" description="Open your Business Workspace." icon="i-lucide-arrow-up-right"
        to="/workspace/business/enquiries" external :prefetch="false" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { customers, enquiries, today } from '../../../dev/businessStudy'

definePageMeta({ layout: 'docs' })
useHead({ title: 'Working Index · FireUX Components' })
if (import.meta.server) {
  const { firebaseClient } = useRuntimeConfig().public
  if (firebaseClient) firebaseClient.anonymous = false
}

const contacts = new Map(customers.map(customer => [customer.id, customer]))
const searchCode = `:search-text="record => [
  record.subject,
  contacts.get(record.customer_id)?.name,
  record.next_action,
].join(' ')"`
const indexCode = `<WorkspaceWorkingIndex title="Enquiries" :records="enquiries" contained>
  <template #cell="{ record, selected, select }">
    <EnquiryCell :enquiry="record" :customer="contacts.get(record.customer_id)"
      :today="today" :selected="selected" @select="select" />
  </template>
  <template #focus="{ record }">
    <EnquiryInFocus :key="record.id" :enquiry="record" :customers="customers" :today="today" />
  </template>
</WorkspaceWorkingIndex>`
</script>
