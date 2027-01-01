// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchen.ts
import type { MaybeRefOrGetter } from 'vue'
import { readIdentity } from 'fireux-workspace/identity'
import { kitchenIdentityFields, type KitchenCreate, type KitchenUpdate } from '../shared/kitchen.model'

type Source = MaybeRefOrGetter<string | undefined>

export function useKitchen() {
  const { $firebaseFetch } = useNuxtApp()
  const collectionKey = 'kitchen:collection'
  const detailKey = (id: string) => `kitchen:detail:${id}`
  const path = (id: string) => `/api/kitchen/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/kitchen', { key: collectionKey, credentials: 'omit', retry: 0 })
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
    return useFirestoreDocument('kitchens', source, (id, data) =>
      readIdentity(id, data, kitchenIdentityFields))
  }

  function read(): ReturnType<typeof collection>
  function read(id: Source): ReturnType<typeof detail>
  function read(id: Source, mode: 'live'): ReturnType<typeof live>
  function read(...args: [] | [Source, 'live'?]) {
    if (!args.length) return collection()
    return args[1] === 'live' ? live(args[0]) : detail(args[0])
  }

  async function create(input: KitchenCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    const saved = await $firebaseFetch('/api/kitchen', { method: 'POST', body: input, signal })
    void refreshNuxtData(collectionKey)
    return saved
  }

  async function update(id: string, changes: KitchenUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected Kitchen response.')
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
