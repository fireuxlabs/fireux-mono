// packages/extensions/fireux-products/entities/Product/composables/useProduct.ts
import type { MaybeRefOrGetter } from 'vue'
import type { ProductCreate, ProductUpdate } from '../shared/product.model'

export function useProduct() {
  const { $firebaseFetch } = useNuxtApp()
  const path = (id: string) => `/api/product/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/product', { key: 'product:collection', credentials: 'omit', retry: 0 })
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

  async function create(input: ProductCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    return $firebaseFetch('/api/product', { method: 'POST', body: input, signal })
  }

  async function update(id: string, changes: ProductUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected Product response.')
    return saved
  }

  return { read, create, update }
}
