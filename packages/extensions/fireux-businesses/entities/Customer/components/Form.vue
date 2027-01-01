<!-- packages/extensions/fireux-businesses/entities/Customer/components/Form.vue -->
<template>
  <UForm :state="draft" :disabled="saving" class="fields" @submit="save">
    <UFormField label="Name" name="name" required>
      <UInput class="field" v-model="draft.name" autofocus size="xl" color="neutral" required :maxlength="entityNameLimit" />
    </UFormField>
    <UFormField label="Email" name="email" hint="Optional">
      <UInput class="field" v-model="draft.email" type="email" size="xl" color="neutral" :maxlength="254" />
    </UFormField>
    <UFormField label="Phone" name="phone" hint="Optional">
      <UInput class="field" v-model="draft.phone" type="tel" size="xl" color="neutral" :maxlength="40" />
    </UFormField>
    <UAlert v-if="error" color="error" :title="error" />
    <div class="actions">
      <UButton type="button" color="neutral" variant="outline" label="Cancel" size="xl" :disabled="saving" @click="$emit('close')" />
      <UButton type="submit" color="neutral" size="xl" :label="customer ? 'Save' : 'Create customer'"
        :loading="saving" :disabled="!draft.name.trim()" />
    </div>
  </UForm>
</template>

<script setup lang="ts">
import type { CustomerCreate, CustomerRead } from '../shared/customer.model'

const { customer, submit } = defineProps<{
  customer?: CustomerRead
  submit: (input: CustomerCreate, signal: AbortSignal) => Promise<void>
}>()
const emit = defineEmits<{ close: [] }>()
const draft = reactive({ name: customer?.name ?? '', email: customer?.email ?? '', phone: customer?.phone ?? '' })
const saving = ref(false)
const error = ref('')
const controller = new AbortController()
onBeforeUnmount(() => controller.abort())
defineExpose({ saving })

async function save() {
  if (saving.value || !draft.name.trim()) return
  saving.value = true
  error.value = ''
  try {
    await submit({ name: draft.name.trim(), email: draft.email.trim(), phone: draft.phone.trim() }, controller.signal)
    if (!controller.signal.aborted) emit('close')
  } catch {
    error.value = 'Could not save this customer. Check the details and try again.'
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.fields { display: grid; gap: 1.25rem; }
.field { width: 100%; }
.actions { display: flex; justify-content: flex-end; gap: .75rem; }
</style>
