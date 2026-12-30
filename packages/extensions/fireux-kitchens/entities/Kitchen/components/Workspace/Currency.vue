<!-- packages/extensions/fireux-kitchens/entities/Kitchen/components/Workspace/Currency.vue -->
<template>
  <UPageCard :orientation="orientation ?? 'horizontal'" icon="i-lucide-coins" variant="ghost">
    <template #title>{{ label ?? 'Kitchen currency' }}</template>
    <template #description>Once saved, the currency cannot be changed.</template>
    <UBadge v-if="currency" icon="i-lucide-lock" color="neutral" variant="subtle">
      {{ currency }}
    </UBadge>
    <UFormField v-else :error="error">
      <UFieldGroup size="lg">
        <CurrencySelect v-model="selected" aria-label="Kitchen currency" :disabled="saving" />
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
const props = defineProps<{ label?: string; currency?: string; orientation?: 'horizontal' | 'vertical' }>()
const emit = defineEmits<{ saved: [] }>()
const { update, kitchen, ensureKitchen, refresh } = useKitchenWorkspace()
const toast = useToast()
const selected = ref<string>()
const saving = ref(false)
const error = ref<string>()
const controller = new AbortController()
onScopeDispose(() => controller.abort())

async function confirm() {
  if (!selected.value || props.currency || saving.value) return
  saving.value = true
  error.value = undefined
  try {
    const { signal } = controller
    await ensureKitchen(signal)
    if (!kitchen.value) await refresh()
    signal.throwIfAborted()
    const owner = kitchen.value?.identity?.currency
      ? kitchen.value
      : await update({ identity: { currency: selected.value } }, signal)
    signal.throwIfAborted()
    if (owner.identity?.currency !== selected.value) throw new Error('Currency unavailable')
    toast.add({ title: 'Currency saved', duration: 1800 })
    emit('saved')
  } catch {
    error.value = 'Could not save the currency. Please try again.'
  } finally {
    saving.value = false
  }
}
</script>
