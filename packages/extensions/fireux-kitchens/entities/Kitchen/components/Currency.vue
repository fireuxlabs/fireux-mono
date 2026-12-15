<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Currency.vue -->
<template>
  <UPageCard orientation="horizontal" icon="i-lucide-coins" variant="ghost">
    <template #title>Currency</template>
    <template #description>Once saved, the currency cannot be changed.</template>
    <UBadge v-if="currency" icon="i-lucide-lock" color="neutral" variant="subtle">
      {{ currency }}
    </UBadge>
    <UFormField v-else :error="error">
      <UFieldGroup size="lg">
        <USelectMenu
          v-model="selected"
          :items="currencies"
          aria-label="Kitchen currency"
          placeholder="Choose currency"
          :disabled="saving"
        />
        <UButton
          :label="selected ? `Set ${selected}` : 'Set currency'"
          :disabled="!selected"
          :loading="saving"
          @click="confirm"
        />
      </UFieldGroup>
    </UFormField>
  </UPageCard>
</template>

<script setup lang="ts">
const props = defineProps<{ currency?: string }>()
const { kitchenDetail: { update } } = useKitchenWorkspace()
const toast = useToast()
const currencies = Intl.supportedValuesOf('currency')
const selected = ref<string>()
const saving = ref(false)
const error = ref('')
const controller = new AbortController()
onScopeDispose(() => controller.abort())

async function confirm() {
  if (!selected.value || props.currency || saving.value) return
  saving.value = true
  error.value = ''
  try {
    await update({ currency: selected.value }, controller.signal)
    if (!controller.signal.aborted) toast.add({ title: 'Currency saved', duration: 1800 })
  } catch {
    error.value = 'Could not save the currency. Please try again.'
  } finally {
    saving.value = false
  }
}
</script>
