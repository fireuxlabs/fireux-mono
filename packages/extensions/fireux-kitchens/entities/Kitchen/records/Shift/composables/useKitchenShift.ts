// packages/extensions/fireux-kitchens/entities/Kitchen/records/Shift/composables/useKitchenShift.ts
import type { Ref } from 'vue'
import type { ShiftEntry } from '../shared/shift.model'

export function useKitchenShift(kitchenId: Ref<string | undefined>) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const key = computed(() => `shift:${user.value?.uid}:${kitchenId.value}`)
  const url = computed(
    () =>
      `/api/kitchen/${encodeURIComponent(kitchenId.value ?? '')}/shift` as const
  )
  const { data, status, error, refresh } = useFetch(url, {
    key,
    $fetch: $firebaseFetch,
    server: false,
    serialize: false,
    enabled: () => !!user.value && !!kitchenId.value,
  })
  const current = computed(() =>
    user.value && kitchenId.value && status.value === 'success'
      ? data.value
      : undefined
  )
  let request: AbortController | undefined
  function cancel() {
    request?.abort()
    request = undefined
  }
  watch(key, cancel, { flush: 'sync' })
  onScopeDispose(cancel)

  async function save(entry: ShiftEntry) {
    if (!current.value || request) return false
    const controller = new AbortController()
    request = controller
    try {
      const saved = await $firebaseFetch(url.value, {
        method: 'POST',
        body: entry,
        signal: controller.signal,
      })
      if (controller.signal.aborted || !current.value) return false
      data.value = {
        ...current.value,
        entries: [
          saved,
          ...current.value.entries.filter((row) => row.id !== saved.id),
        ],
      }
      return true
    } finally {
      if (request === controller) request = undefined
    }
  }
  return { data: current, error, refresh, save, key }
}
