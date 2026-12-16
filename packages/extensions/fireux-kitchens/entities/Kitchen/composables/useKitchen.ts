// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchen.ts
import type { MaybeRefOrGetter } from 'vue'
import type { Kitchen } from '../shared/kitchen.model'

type KitchenChanges = Partial<Kitchen>

export function useKitchen() {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()

  function collection() {
    const { data, status, error, refresh } = useFetch('/api/kitchen', {
      $fetch: $firebaseFetch,
      key: () => `kitchen:collection:${uid.value ?? ''}`,
      server: false,
      serialize: false,
      enabled: () => !!uid.value,
      dedupe: 'defer',
    })

    return {
      data: computed(() => uid.value && status.value === 'success' ? data.value : undefined),
      status, error, refresh,
    }
  }

  function detail(kitchenId: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(kitchenId))
    const path = computed(() => `/api/kitchen/${encodeURIComponent(id.value ?? '')}` as const)
    const scopeKey = computed(() => `kitchen:detail:${uid.value ?? ''}:${path.value}`)
    const { data, status, error, refresh, clear } = useFetch(path, {
      $fetch: $firebaseFetch,
      key: scopeKey,
      server: false,
      serialize: false,
      enabled: () => !!uid.value && !!id.value && id.value !== '.' && id.value !== '..',
      dedupe: 'defer',
    })
    const current = computed(() =>
      uid.value && status.value === 'success' && data.value?.id === id.value ? data.value : undefined,
    )

    async function update(changes: KitchenChanges, signal?: AbortSignal) {
      if (!current.value) throw new Error('Kitchen editing is unavailable.')
      const scope = scopeKey.value
      try {
        const saved = await $firebaseFetch(path.value, { method: 'PATCH', body: changes, signal })
        if (signal?.aborted || scope !== scopeKey.value || !current.value) return
        data.value = { ...current.value, ...saved }
        return saved
      } catch (cause) {
        const code = (cause as { statusCode?: number })?.statusCode
        if (!signal?.aborted && scope === scopeKey.value && (code === 401 || code === 403 || code === 404)) {
          clear()
          error.value = createError({ statusCode: code })
          status.value = 'error'
        }
        throw cause
      }
    }

    return { data: current, status, error, refresh, update }
  }

  function provision(signal: AbortSignal) {
    return $firebaseFetch('/api/kitchen/workspace/provision', { method: 'POST', signal })
  }

  return { collection, detail, provision }
}
