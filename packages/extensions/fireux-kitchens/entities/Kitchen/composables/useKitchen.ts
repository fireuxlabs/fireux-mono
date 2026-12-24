// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchen.ts
import type { MaybeRefOrGetter } from 'vue'
import type { KitchenChanges } from '../shared/kitchen.model'

export function useKitchen(source: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const id = toRef(source)
  const path = computed(() => `/api/kitchen/${encodeURIComponent(id.value ?? '')}` as const)
  const scopeKey = computed(() => `kitchen:detail:${user.value?.uid ?? ''}:${path.value}`)

  const { data, status, error, refresh, clear } = useFirebaseFetch(path, {
    key: scopeKey,
    enabled: () => !!user.value && !!id.value && id.value !== '.' && id.value !== '..',
  })

  const kitchen = computed(() =>
    user.value && status.value === 'success' && data.value?.id === id.value ? data.value : undefined,
  )

  async function create(signal: AbortSignal): Promise<boolean> {
    const uid = user.value?.uid
    if (!uid || id.value || signal.aborted) return false
    await $firebaseFetch('/api/kitchen', { method: 'POST', signal })
    return !signal.aborted && user.value?.uid === uid
  }

  async function update(changes: KitchenChanges, signal: AbortSignal) {
    if (signal.aborted) return
    if (!kitchen.value) throw new Error('Kitchen editing is unavailable.')
    const scope = scopeKey.value
    try {
      const saved = await $firebaseFetch(path.value, { method: 'PATCH', body: changes, signal })
      if (signal.aborted || scope !== scopeKey.value || !kitchen.value) return
      data.value = {
        ...kitchen.value,
        ...saved,
        menus: { ...kitchen.value.menus, ...saved.menus },
        identity: { ...kitchen.value.identity, ...saved.identity },
      }
      return saved
    } catch (cause) {
      const code = (cause as { statusCode?: number })?.statusCode
      if (!signal.aborted && scope === scopeKey.value && (code === 401 || code === 403 || code === 404)) {
        clear()
        error.value = createError({ statusCode: code })
        status.value = 'error'
      }
      throw cause
    }
  }

  return { kitchen, status, error, refresh, create, update }
}
