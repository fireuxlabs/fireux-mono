// packages/extensions/fireux-portfolios/entities/Portfolio/composables/usePortfolio.ts
import type { MaybeRefOrGetter } from 'vue'
import type { PortfolioCreate, PortfolioUpdate } from '../shared/portfolio.model'

export function usePortfolio() {
  const { $firebaseFetch } = useNuxtApp()
  const collectionKey = 'portfolio:collection'
  const detailKey = (id: string) => `portfolio:detail:${id}`
  const path = (id: string) => `/api/portfolio/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/portfolio', { key: collectionKey, credentials: 'omit', retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    return useFetch(() => path(id.value ?? ''), {
      key: () => detailKey(id.value ?? ''),
      dedupe: 'defer',
      enabled: () => isFirestoreDocumentId(id.value),
      credentials: 'omit',
      retry: 0,
    })
  }

  function read(): ReturnType<typeof collection>
  function read(id: MaybeRefOrGetter<string | undefined>): ReturnType<typeof detail>
  function read(...args: [] | [MaybeRefOrGetter<string | undefined>]) {
    return args.length ? detail(args[0]) : collection()
  }

  async function create(input: PortfolioCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    const saved = await $firebaseFetch('/api/portfolio', { method: 'POST', body: input, signal })
    void refreshNuxtData(collectionKey)
    return saved
  }

  async function update(id: string, changes: PortfolioUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected Portfolio response.')
    void refreshNuxtData([collectionKey, detailKey(id)])
    return saved
  }

  async function remove(id: string, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    await $firebaseFetch(path(id), { method: 'DELETE', signal })
    clearNuxtData(detailKey(id))
    void refreshNuxtData(collectionKey)
  }

  return { read, create, update, delete: remove }
}
