// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchen.ts
import type { MaybeRefOrGetter } from 'vue'
import type { KitchenChanges } from '../shared/kitchen.model'

export function useKitchen() {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const path = (id: string) => `/api/kitchen/${encodeURIComponent(id)}` as const
  const key = (id: string) => `kitchen:detail:${user.value?.uid ?? ''}:${path(id)}`

  const collectionKey = () => `kitchen:collection:${user.value?.uid ?? ''}`

  function collection() {
    return useFirebaseFetch('/api/kitchen', { key: collectionKey })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = toRef(source)
    return useFirebaseFetch(() => path(id.value ?? ''), {
      key: () => key(id.value ?? ''),
      enabled: () => !!id.value && id.value !== '.' && id.value !== '..',
    })
  }

  function read(): ReturnType<typeof collection>
  function read(id: MaybeRefOrGetter<string | undefined>): ReturnType<typeof detail>
  function read(...args: [] | [MaybeRefOrGetter<string | undefined>]) {
    return args.length ? detail(args[0]) : collection()
  }

  // First creation accepts no fields. A repeated request may find an existing reference.
  async function create(input?: void, signal?: AbortSignal) {
    if (input !== undefined) throw new Error('Kitchen creation does not accept fields.')
    const saved = await $firebaseFetch('/api/kitchen', { method: 'POST', signal })
    void refreshNuxtData(collectionKey())
    return saved
  }

  async function update(id: string, changes: KitchenChanges, signal?: AbortSignal) {
    if (!id || id === '.' || id === '..') throw new Error('Invalid Kitchen ID.')
    const detailKey = key(id)
    try {
      const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
      if (saved.id !== id) throw new Error('Unexpected Kitchen response.')
      const scope = effectScope()
      scope.run(() => {
        const { data } = useNuxtData<typeof saved>(detailKey)
        if (data.value?.id === id) data.value = saved
      })
      scope.stop()
      void refreshNuxtData(collectionKey())
      return saved
    } catch (cause) {
      const code = (cause as { statusCode?: number }).statusCode
      if (!signal?.aborted && (code === 401 || code === 403 || code === 404)) {
        clearNuxtData([collectionKey(), detailKey])
        void refreshNuxtData([collectionKey(), detailKey])
      }
      throw cause
    }
  }

  async function remove(id: string, signal?: AbortSignal): Promise<void> {
    if (!id || id === '.' || id === '..') throw new Error('Invalid Kitchen ID.')
    await $firebaseFetch(path(id), { method: 'DELETE', signal })
  }

  return { read, create, update, delete: remove }
}
