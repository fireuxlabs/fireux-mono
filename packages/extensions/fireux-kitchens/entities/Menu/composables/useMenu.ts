// packages/extensions/fireux-kitchens/entities/Menu/composables/useMenu.ts
import type { MaybeRefOrGetter } from 'vue'
import type { MenuCreate, MenuUpdate } from '../shared/menu.model'

export function useMenu(parent: MaybeRefOrGetter<string | undefined>) {
  const { $firebaseFetch, $firebaseReads } = useNuxtApp()
  const kitchenId = computed(() => toValue(parent))
  const collectionKey = () => JSON.stringify(['menu', $firebaseReads?.user.value?.uid, kitchenId.value])
  const detailKey = (id: string) => `${collectionKey()}:${id}`
  const path = () => `/api/kitchen/${encodeURIComponent(kitchenId.value ?? '')}/menus` as const
  const menuPath = (id: string) => `${path()}/${encodeURIComponent(id)}` as const

  function collection() {
    return useFirebaseFetch(path, {
      key: collectionKey,
      enabled: () => isFirestoreDocumentId(kitchenId.value),
      retry: 0,
    })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    return useFirebaseFetch(() => menuPath(id.value ?? ''), {
      key: () => detailKey(id.value ?? ''),
      enabled: () => isFirestoreDocumentId(kitchenId.value) && isFirestoreDocumentId(id.value),
      retry: 0,
    })
  }

  function read(): ReturnType<typeof collection>
  function read(id: MaybeRefOrGetter<string | undefined>): ReturnType<typeof detail>
  function read(...args: [] | [MaybeRefOrGetter<string | undefined>]) {
    return args.length ? detail(args[0]) : collection()
  }

  async function create(input: MenuCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(kitchenId.value)) throw createError({ statusCode: 404 })
    const key = collectionKey()
    const saved = await $firebaseFetch(path(), { method: 'POST', body: input, signal })
    void refreshNuxtData(key)
    return saved
  }

  async function update(id: string, changes: MenuUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(kitchenId.value) || !isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const keys = [collectionKey(), detailKey(id)]
    const saved = await $firebaseFetch(menuPath(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected Menu response.')
    void refreshNuxtData(keys)
    return saved
  }

  async function remove(id: string, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(kitchenId.value) || !isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const collection = collectionKey()
    const detail = detailKey(id)
    await $firebaseFetch(menuPath(id), { method: 'DELETE', signal })
    clearNuxtData(detail)
    void refreshNuxtData(collection)
  }

  return { read, create, update, delete: remove }
}
