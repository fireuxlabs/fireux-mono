<!-- packages/extensions/fireux-workspace/app/components/Workspace/Currency.vue -->
<template>
  <div class="currency-form">
    <UAlert v-if="error" color="error" :title="error.statusCode === 409 ? 'Check the existing currency.' : 'Could not load the currency.'">
      <template #actions><UButton label="Try again" color="neutral" @click="refresh()" /></template>
    </UAlert>
    <UProgress v-else-if="!data" aria-label="Loading currency" />
    <template v-else-if="data.currency">
      <div class="currency">
        <span><UIcon name="i-lucide-banknote" /> Currency</span>
        <strong><UIcon name="i-lucide-lock-keyhole" aria-label="Locked" /> {{ data.currency }}</strong>
      </div>
      <slot :currency="data.currency" />
    </template>
    <template v-else>
      <UFormField label="Currency" required>
        <CurrencySelect v-model="choice" class="field" size="xl" :disabled="saving" />
      </UFormField>
      <p v-if="choice">This {{ workspace }} will use {{ choice }}. You can’t change it once saved.</p>
      <UAlert v-if="failure" color="error" :title="failure" />
      <UButton color="neutral" size="xl" block :disabled="!choice" :loading="saving"
        :label="choice ? 'Set currency to ' + choice : 'Set currency'" @click="save" />
    </template>
  </div>
</template>

<script setup lang="ts">
const { entityId } = defineProps<{ entityId: string }>()
const { workspace } = useWorkspaceRoute()
const { $firebaseFetch } = useNuxtApp()
const path = `/api/${workspace.value}/${encodeURIComponent(entityId)}/currency` as const
const { data, error, refresh } = useFirebaseFetch<{ currency: string | null }>(path, { retry: 0 })
const choice = ref<string>()
const saving = ref(false)
const failure = ref('')
const controller = new AbortController()
onScopeDispose(() => controller.abort())

async function save() {
  if (!choice.value || saving.value || !$firebaseFetch) return
  saving.value = true
  failure.value = ''
  const { signal } = controller
  try {
    const saved = await $firebaseFetch(path, { method: 'POST', body: { currency: choice.value }, signal })
    if (!saved || typeof saved !== 'object' || !('currency' in saved) || saved.currency !== choice.value) {
      throw new Error('Unexpected currency response')
    }
    if (!signal.aborted) data.value = { currency: choice.value }
  } catch (cause) {
    if (signal.aborted) return
    const response = cause as { statusCode?: number; data?: { statusMessage?: string } }
    failure.value = response.data?.statusMessage || 'Could not save the currency. Try again.'
    if (response.statusCode === 409) await refresh()
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.currency-form { display: grid; gap: calc(4 * var(--spacing)); }
.field { width: 100%; }
.currency, .currency > * { display: flex; align-items: center; gap: calc(2 * var(--spacing)); }
.currency { justify-content: space-between; }
.currency [data-slot="icon"] { color: var(--ui-text-muted); }
</style>
