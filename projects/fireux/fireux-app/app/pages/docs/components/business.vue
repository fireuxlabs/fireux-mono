<!-- projects/fireux/fireux-app/app/pages/docs/components/business.vue -->
<template>
  <UPage>
    <UPageHeader title="Business" description="Select a fictional customer to compare a complete contact, a name alone and a long organisation name.">
      <template #links>
        <UButton label="Working Index" to="/docs/components/working-index" color="neutral" variant="outline" trailing-icon="i-lucide-arrow-right" />
      </template>
    </UPageHeader>
    <UPageBody>
      <DocsSection title="CustomerCell and CustomerInFocus">
        <DocsExample :code="customerCode">
          <WorkspaceWorkingIndex class="example-index" title="Customers" :records="customers" contained>
            <template #cell="{ record, selected, select }">
              <CustomerCell :customer="record" :selected="selected" @select="select" />
            </template>
            <template #focus="{ record }">
              <CustomerInFocus :customer="record" />
            </template>
          </WorkspaceWorkingIndex>
        </DocsExample>
        <p>Both components take a <code>CustomerRead</code>. The Cell receives <code>selected</code> and emits <code>select</code>. Omit <code>to</code> to keep the focus panel read-only and on this page.</p>
      </DocsSection>
      <DocsSection title="CustomerPill and EnquiryPill">
        <p>Pass a <code>customer</code> for the name and initials, or a <code>stage</code> for the status of a piece of work.</p>
        <DocsExample title="Contact identity" code='<CustomerPill :customer="customer" />'>
          <UPageGrid class="example-grid">
            <CustomerPill v-for="customer in customers" :key="customer.id" :customer="customer" />
          </UPageGrid>
        </DocsExample>
        <DocsExample title="Enquiry stages" code='<EnquiryPill :stage="enquiry.stage" />'>
          <div class="stages">
            <EnquiryPill v-for="stage in enquiryStages" :key="stage" :stage="stage" />
          </div>
        </DocsExample>
      </DocsSection>
      <UPageCard title="Your customers" description="Open your Business Workspace." icon="i-lucide-arrow-up-right"
        to="/workspace/business/customers" external :prefetch="false" />
    </UPageBody>
  </UPage>
</template>

<script setup lang="ts">
import { enquiryStages } from 'fireux-businesses/entities/Enquiry/shared/enquiry.model'
import { customers } from '../../../dev/businessStudy'

definePageMeta({ layout: 'docs' })
useHead({ title: 'Business · FireUX Components' })
if (import.meta.server) {
  const { firebaseClient } = useRuntimeConfig().public
  if (firebaseClient) firebaseClient.anonymous = false
}

const customerCode = `<WorkspaceWorkingIndex title="Customers" :records="customers" contained>
  <template #cell="{ record, selected, select }">
    <CustomerCell :customer="record" :selected="selected" @select="select" />
  </template>
  <template #focus="{ record }">
    <CustomerInFocus :customer="record" />
  </template>
</WorkspaceWorkingIndex>`
</script>

<style scoped>
.stages { display: flex; flex-wrap: wrap; gap: .75rem; }
</style>
