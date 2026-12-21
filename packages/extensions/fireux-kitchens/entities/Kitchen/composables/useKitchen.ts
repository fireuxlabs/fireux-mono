// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchen.ts
import type { MaybeRefOrGetter } from 'vue'
import type { KitchenChanges } from '../shared/kitchen.model'

export function useKitchen(source: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const id = toRef(source)
  const path = computed(() => `/api/kitchen/${encodeURIComponent(id.value ?? '')}` as const)
  const scopeKey = computed(() => `kitchen:detail:${user.value?.uid ?? ''}:${path.value}`)

  const { data, status, error, refresh, clear } = useFetch(path, {
    $fetch: $firebaseFetch,
    key: scopeKey,
    server: false,
    serialize: false,
    enabled: () => !!user.value && !!id.value && id.value !== '.' && id.value !== '..',
    dedupe: 'defer',
  })

  const kitchen = computed(() =>
    user.value && status.value === 'success' && data.value?.id === id.value ? data.value : undefined,
  )

  async function update(changes: KitchenChanges, signal?: AbortSignal) {
    if (!kitchen.value) throw new Error('Kitchen editing is unavailable.')
    const scope = scopeKey.value
    try {
      const saved = await $firebaseFetch(path.value, { method: 'PATCH', body: changes, signal })
      if (signal?.aborted || scope !== scopeKey.value || !kitchen.value) return
      data.value = {
        ...kitchen.value,
        ...saved,
        identity: { ...kitchen.value.identity, ...saved.identity },
      }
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

  return { kitchen, status, error, refresh, update }
}

export function useKitchenCollection() {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const { data, status, error, refresh } = useFetch('/api/kitchen', {
    $fetch: $firebaseFetch,
    key: () => `kitchen:collection:${user.value?.uid ?? ''}`,
    server: false,
    serialize: false,
    enabled: () => !!user.value,
    dedupe: 'defer',
  })

  return {
    kitchens: computed(() => user.value && status.value === 'success' ? data.value : undefined),
    status, error, refresh,
  }
}
