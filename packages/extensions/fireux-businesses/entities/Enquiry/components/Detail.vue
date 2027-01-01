<!-- packages/extensions/fireux-businesses/entities/Enquiry/components/Detail.vue -->
<template>
  <section class="detail">
    <UButton :to="backTo" color="neutral" variant="ghost" icon="i-lucide-arrow-left" label="Enquiries" />
    <UAlert v-if="error || contactError" color="neutral" title="Enquiry unavailable">
      <template #actions><UButton color="neutral" label="Try again" @click="refresh(); refreshContacts()" /></template>
    </UAlert>
    <EnquiryInFocus v-else-if="enquiry?.id === id && customers" detail :enquiry="enquiry" :customers="customers" :today="today"
      :update="directory.update" :remove="remove" />
    <UProgress v-else aria-label="Loading enquiry" />
  </section>
</template>

<script setup lang="ts">
import type { CustomerParent } from '../../Customer/composables/useCustomer'
const { id, parent, backTo } = defineProps<{ id: string; parent: CustomerParent; backTo: string }>()
const directory = useEnquiry(parent)
const { data: enquiry, error, refresh } = directory.read(() => id)
const { data: customers, error: contactError, refresh: refreshContacts } = useCustomer(parent).read()
const today = useWorkspaceToday()

const controller = new AbortController()
onBeforeUnmount(() => controller.abort())

async function remove() {
  await directory.delete(id, controller.signal)
  if (!controller.signal.aborted) await navigateTo(backTo)
}
</script>

<style scoped>
.detail { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.25rem; max-width: 40rem; margin: auto; }
.detail > a { justify-self: start; }
</style>
