// packages/extensions/fireux-businesses/entities/Customer/composables/useCustomer.ts
import type { MaybeRefOrGetter } from 'vue'
import type { CustomerCreate, CustomerUpdate } from '../shared/customer.model'

export type CustomerParent = { type: 'project' | 'business'; id: string }

export function useCustomer(parent: CustomerParent) {
  const { $firebaseFetch, $firebaseReads } = useNuxtApp()
  const collectionKey = () => JSON.stringify(['customer', $firebaseReads?.user.value?.uid, parent.type, parent.id])
  const detailKey = (id: string) => `${collectionKey()}:${id}`
  const path = () => `/api/${parent.type}/${encodeURIComponent(parent.id)}/customers` as const
  const customerPath = (id: string) => `${path()}/${encodeURIComponent(id)}` as const

  function collection() {
    return useFirebaseFetch(path, {
      key: collectionKey,
      enabled: () => isFirestoreDocumentId(parent.id),
      retry: 0,
    })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    return useFirebaseFetch(() => customerPath(id.value ?? ''), {
      key: () => detailKey(id.value ?? ''),
      enabled: () => isFirestoreDocumentId(parent.id) && isFirestoreDocumentId(id.value),
      retry: 0,
    })
  }

  function read(): ReturnType<typeof collection>
  function read(id: MaybeRefOrGetter<string | undefined>): ReturnType<typeof detail>
  function read(...args: [] | [MaybeRefOrGetter<string | undefined>]) {
    return args.length ? detail(args[0]) : collection()
  }

  async function create(input: CustomerCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(parent.id)) throw createError({ statusCode: 404 })
    const key = collectionKey()
    const saved = await $firebaseFetch(path(), { method: 'POST', body: input, signal })
    void refreshNuxtData(key)
    return saved
  }

  async function update(id: string, changes: CustomerUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(parent.id) || !isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const keys = [collectionKey(), detailKey(id)]
    const saved = await $firebaseFetch(customerPath(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected Customer response.')
    void refreshNuxtData(keys)
    return saved
  }

  async function remove(id: string, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(parent.id) || !isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const collection = collectionKey()
    const detail = detailKey(id)
    await $firebaseFetch(customerPath(id), { method: 'DELETE', signal })
    clearNuxtData(detail)
    void refreshNuxtData(collection)
  }

  return { read, create, update, delete: remove }
}
