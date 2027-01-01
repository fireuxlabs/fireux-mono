// packages/extensions/fireux-properties/entities/Property/composables/useProperty.ts
import type { MaybeRefOrGetter } from 'vue'
import { readIdentity } from 'fireux-workspace/identity'
import { propertyIdentityFields, type PropertyCreate, type PropertyUpdate } from '../shared/property.model'

type Source = MaybeRefOrGetter<string | undefined>

export function useProperty() {
  const { $firebaseFetch } = useNuxtApp()
  const collectionKey = 'property:collection'
  const detailKey = (id: string) => `property:detail:${id}`
  const path = (id: string) => `/api/property/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/property', { key: collectionKey, credentials: 'omit', retry: 0 })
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
    return useFirestoreDocument('properties', source, (id, data) =>
      readIdentity(id, data, propertyIdentityFields))
  }

  function read(): ReturnType<typeof collection>
  function read(id: Source): ReturnType<typeof detail>
  function read(id: Source, mode: 'live'): ReturnType<typeof live>
  function read(...args: [] | [Source, 'live'?]) {
    if (!args.length) return collection()
    return args[1] === 'live' ? live(args[0]) : detail(args[0])
  }

  async function create(input: PropertyCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    const saved = await $firebaseFetch('/api/property', { method: 'POST', body: input, signal })
    void refreshNuxtData(collectionKey)
    return saved
  }

  async function update(id: string, changes: PropertyUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected Property response.')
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
