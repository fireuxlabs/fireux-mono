// packages/extensions/fireux-portfolios/entities/Portfolio/composables/usePortfolio.ts
import type { MaybeRefOrGetter } from 'vue'
import type { Portfolio } from '../shared/portfolio.model'

export function usePortfolio() {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const path = (id: string) => `/api/portfolio/${encodeURIComponent(id)}` as const
  const key = (id: string) => `portfolio:detail:${user.value?.uid ?? ''}:${path(id)}`

  const collectionKey = () => `portfolio:collection:${user.value?.uid ?? ''}`

  function collection() {
    return useFirebaseFetch('/api/portfolio', { key: collectionKey })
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
    if (input !== undefined) throw new Error('Portfolio creation does not accept fields.')
    const saved = await $firebaseFetch('/api/portfolio', { method: 'POST', signal })
    void refreshNuxtData(collectionKey())
    return saved
  }

  async function update(id: string, changes: Partial<Portfolio>, signal?: AbortSignal) {
    if (!id || id === '.' || id === '..') throw new Error('Invalid Portfolio ID.')
    const keys = [collectionKey(), key(id)]
    try {
      const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
      if (saved.id !== id) throw new Error('Unexpected Portfolio response.')
      void refreshNuxtData(keys)
      return saved
    } catch (cause) {
      const code = (cause as { statusCode?: number }).statusCode
      if (!signal?.aborted && (code === 401 || code === 403 || code === 404)) {
        clearNuxtData(keys)
        void refreshNuxtData(keys)
      }
      throw cause
    }
  }

  async function remove(id: string, signal?: AbortSignal): Promise<void> {
    if (!id || id === '.' || id === '..') throw new Error('Invalid Portfolio ID.')
    await $firebaseFetch(path(id), { method: 'DELETE', signal })
  }

  return { read, create, update, delete: remove }
}
