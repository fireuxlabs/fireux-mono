// packages/extensions/fireux-suppliers/entities/Supplier/composables/useSupplier.ts
import type { MaybeRefOrGetter } from 'vue'
import type { SupplierCreate, SupplierUpdate } from '../shared/supplier.model'

export function useSupplier() {
  const { $firebaseFetch } = useNuxtApp()
  const path = (id: string) => `/api/supplier/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/supplier', { key: 'supplier:collection', credentials: 'omit', retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    return useFetch(() => path(id.value ?? ''), {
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
