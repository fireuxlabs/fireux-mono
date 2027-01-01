// packages/extensions/fireux-businesses/entities/Enquiry/composables/useEnquiry.ts
import type { MaybeRefOrGetter } from 'vue'
import type { CustomerParent } from '../../Customer/composables/useCustomer'
import type { EnquiryCreate, EnquiryUpdate } from '../shared/enquiry.model'

export function useEnquiry(parent: CustomerParent) {
  const { $firebaseFetch, $firebaseReads } = useNuxtApp()
  const collectionKey = () => JSON.stringify(['enquiry', $firebaseReads?.user.value?.uid, parent.type, parent.id])
  const detailKey = (id: string) => `${collectionKey()}:${id}`
  const path = () => `/api/${parent.type}/${encodeURIComponent(parent.id)}/enquiries` as const
  const enquiryPath = (id: string) => `${path()}/${encodeURIComponent(id)}` as const

  function collection() {
    return useFirebaseFetch(path, {
      key: collectionKey,
      enabled: () => isFirestoreDocumentId(parent.id),
      retry: 0,
    })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    return useFirebaseFetch(() => enquiryPath(id.value ?? ''), {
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

  async function create(input: EnquiryCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(parent.id)) throw createError({ statusCode: 404 })
    const key = collectionKey()
    const saved = await $firebaseFetch(path(), { method: 'POST', body: input, signal })
    void refreshNuxtData(key)
    return saved
  }

  async function update(id: string, changes: EnquiryUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(parent.id) || !isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const keys = [collectionKey(), detailKey(id)]
    const saved = await $firebaseFetch(enquiryPath(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected Enquiry response.')
    void refreshNuxtData(keys)
    return saved
  }

  async function remove(id: string, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(parent.id) || !isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const collection = collectionKey()
    const detail = detailKey(id)
    await $firebaseFetch(enquiryPath(id), { method: 'DELETE', signal })
    clearNuxtData(detail)
    void refreshNuxtData(collection)
  }

  return { read, create, update, delete: remove }
}
