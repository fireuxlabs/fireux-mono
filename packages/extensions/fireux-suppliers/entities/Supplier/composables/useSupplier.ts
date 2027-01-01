// packages/extensions/fireux-suppliers/entities/Supplier/composables/useSupplier.ts
import type { MaybeRefOrGetter } from 'vue'
import { readIdentity } from 'fireux-workspace/identity'
import { isSupplierWorkspace, supplierIdentityFields, type SupplierCreate, type SupplierUpdate } from '../shared/supplier.model'

type Source = MaybeRefOrGetter<string | undefined>

export function useSupplier() {
  const { $firebaseFetch } = useNuxtApp()
  const path = (id: string) => `/api/supplier/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/supplier', { key: 'supplier:collection', credentials: 'omit', retry: 0 })
  }

  function detail(source: Source) {
    const id = computed(() => toValue(source))
    return useFetch(() => path(id.value ?? ''), {
      enabled: () => isFirestoreDocumentId(id.value),
      credentials: 'omit',
      retry: 0,
    })
  }

  function live(source: Source) {
    return useFirestoreDocument('suppliers', source, (id, data) =>
      isSupplierWorkspace(data) ? readIdentity(id, data, supplierIdentityFields) : undefined)
  }

  function read(): ReturnType<typeof collection>
  function read(id: Source): ReturnType<typeof detail>
  function read(id: Source, mode: 'live'): ReturnType<typeof live>
  function read(...args: [] | [Source, 'live'?]) {
    if (!args.length) return collection()
    return args[1] === 'live' ? live(args[0]) : detail(args[0])
  }

  async function create(input: SupplierCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    const saved = await $firebaseFetch('/api/supplier', { method: 'POST', body: input, signal })
    return saved
  }

  async function update(id: string, changes: SupplierUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected Supplier response.')
    return saved
  }

  async function remove(id: string, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    await $firebaseFetch(path(id), { method: 'DELETE', signal })
  }

  return { read, create, update, delete: remove }
}
