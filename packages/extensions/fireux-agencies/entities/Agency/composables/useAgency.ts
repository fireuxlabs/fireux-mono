// packages/extensions/fireux-agencies/entities/Agency/composables/useAgency.ts
import type { MaybeRefOrGetter } from 'vue'
import { readIdentity } from 'fireux-workspace/identity'
import { agencyIdentityFields, type AgencyCreate, type AgencyUpdate } from '../shared/agency.model'

type Source = MaybeRefOrGetter<string | undefined>

export function useAgency() {
  const { $firebaseFetch } = useNuxtApp()
  const collectionKey = 'agency:collection'
  const detailKey = (id: string) => `agency:detail:${id}`
  const path = (id: string) => `/api/agency/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/agency', { key: collectionKey, credentials: 'omit', retry: 0 })
  }

  function detail(source: Source) {
    const id = computed(() => toValue(source))
    return useFetch(() => path(id.value ?? ''), {
      key: () => detailKey(id.value ?? ''),
      dedupe: 'defer',
      enabled: () => isFirestoreDocumentId(id.value),
      credentials: 'omit',
      retry: 0,
    })
  }

  function live(source: Source) {
    return useFirestoreDocument('agencies', source, (id, data) =>
      readIdentity(id, data, agencyIdentityFields))
  }

  function read(): ReturnType<typeof collection>
  function read(id: Source): ReturnType<typeof detail>
  function read(id: Source, mode: 'live'): ReturnType<typeof live>
  function read(...args: [] | [Source, 'live'?]) {
    if (!args.length) return collection()
    return args[1] === 'live' ? live(args[0]) : detail(args[0])
  }

  async function create(input: AgencyCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    const saved = await $firebaseFetch('/api/agency', { method: 'POST', body: input, signal })
    void refreshNuxtData(collectionKey)
    return saved
  }

  async function update(id: string, changes: AgencyUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected Agency response.')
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
