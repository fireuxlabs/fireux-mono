// packages/extensions/fireux-clients/entities/Client/composables/useClient.ts
import type { WorkspaceEntity } from 'fireux-workspace/entity'
import type { MaybeRefOrGetter } from 'vue'

export function useClient(source: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const id = toRef(source)
  const path = computed(() => `/api/client/${encodeURIComponent(id.value ?? '')}` as const)
  const scopeKey = computed(() => `client:detail:${user.value?.uid ?? ''}:${path.value}`)

  const { data, status, error, refresh, clear } = useFirebaseFetch(path, {
    key: scopeKey,
    enabled: () => !!user.value && !!id.value && id.value !== '.' && id.value !== '..',
  })

  const client = computed(() =>
    user.value && status.value === 'success' && data.value?.id === id.value ? data.value : undefined,
  )

  async function create(signal: AbortSignal): Promise<boolean> {
    const uid = user.value?.uid
    if (!uid || id.value || signal.aborted) return false
    await $firebaseFetch('/api/client', { method: 'POST', signal })
    return !signal.aborted && user.value?.uid === uid
  }

  async function update(changes: Partial<WorkspaceEntity>, signal: AbortSignal) {
    if (signal.aborted) return
    if (!client.value) throw new Error('Client editing is unavailable.')
    const scope = scopeKey.value
    try {
      const saved = await $firebaseFetch(path.value, { method: 'PATCH', body: changes, signal })
      if (signal.aborted || scope !== scopeKey.value || !client.value) return
      data.value = { ...client.value, ...saved }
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

  return { client, status, error, refresh, create, update }
}
