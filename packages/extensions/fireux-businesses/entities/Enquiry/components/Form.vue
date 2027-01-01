<!-- packages/extensions/fireux-businesses/entities/Enquiry/components/Form.vue -->
<template>
  <UForm :state="draft" :disabled="saving" class="fields" @submit="save">
    <template v-if="!quick">
      <UFormField label="Customer" name="customer_id" required>
        <USelect v-model="draft.customer_id" class="field" :items="choices" placeholder="Choose a customer" size="xl" color="neutral" />
      </UFormField>
      <UFormField label="Subject" name="subject" required>
        <UInput v-model="draft.subject" class="field" size="xl" color="neutral" required />
      </UFormField>
      <UFormField label="Notes" name="notes">
        <UTextarea v-model="draft.notes" class="field" :rows="3" size="xl" color="neutral" />
      </UFormField>
    </template>
    <UFormField label="Next action" name="next_action">
      <UTextarea v-model="draft.next_action" class="field" :rows="2" size="xl" color="neutral" />
    </UFormField>
    <UFormField label="Follow-up date" name="follow_up_on" hint="Optional">
      <UInput v-model="draft.follow_up_on" class="field" type="date" size="xl" color="neutral" />
    </UFormField>
    <UAlert v-if="error" color="error" :title="error" />
    <div class="actions">
      <UButton type="button" color="neutral" variant="outline" size="xl" label="Cancel" :disabled="saving" @click="$emit('close')" />
      <UButton type="submit" color="neutral" size="xl" :label="enquiry ? 'Save' : 'Create enquiry'" :loading="saving"
        :disabled="!draft.customer_id || !draft.subject.trim() || (!!draft.follow_up_on && !isWorkspaceDate(draft.follow_up_on))" />
    </div>
  </UForm>
</template>

<script setup lang="ts">
import type { CustomerRead } from '../../Customer/shared/customer.model'
import { isWorkspaceDate } from 'fireux-workspace/date'
import { type EnquiryRead, type EnquiryCreate } from '../shared/enquiry.model'

const { customers, enquiry, quick, submit } = defineProps<{
  customers: CustomerRead[]
  enquiry?: EnquiryRead
  quick?: boolean
  submit: (input: EnquiryCreate, signal: AbortSignal) => Promise<void>
}>()
const emit = defineEmits<{ close: [] }>()
const choices = computed(() => customers.map(customer => ({ label: customer.name, value: customer.id })))
const draft = reactive({
  customer_id: enquiry?.customer_id ?? (customers.length === 1 ? customers[0]?.id : undefined),
  subject: enquiry?.subject ?? '', notes: enquiry?.notes ?? '',
  next_action: enquiry?.next_action ?? '', follow_up_on: enquiry?.follow_up_on ?? '',
})
const saving = ref(false)
const error = ref('')
const controller = new AbortController()
onBeforeUnmount(() => controller.abort())
defineExpose({ saving })

async function save() {
  if (saving.value || !draft.customer_id || !draft.subject.trim()) return
  saving.value = true
  error.value = ''
  try {
    await submit({
      customer_id: draft.customer_id, subject: draft.subject.trim(), notes: draft.notes.trim(),
      next_action: draft.next_action.trim(), ...(draft.follow_up_on && { follow_up_on: draft.follow_up_on }),
    }, controller.signal)
    if (!controller.signal.aborted) emit('close')
  } catch {
    error.value = 'Could not save this enquiry. Check the customer and details.'
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.fields { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1.125rem; }
.fields :deep(.field) { width: 100%; }
.actions { display: flex; justify-content: flex-end; gap: .75rem; }
</style>
