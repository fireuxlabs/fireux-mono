// packages/extensions/fireux-products/entities/Product/composables/useProduct.ts
import type { MaybeRefOrGetter } from 'vue'
import type { ProductInput } from '../shared/product.model'

const collectionKey = 'product:collection'
const detailKey = (id: string) => 'product:detail:' + id

export function useProduct() {
  const { $firebaseFetch } = useNuxtApp()
  const path = (id: string) => `/api/product/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/product', { key: collectionKey, retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = toRef(source)
    return useFetch(() => path(id.value ?? ''), {
      key: () => detailKey(id.value ?? ''),
      enabled: () => !!id.value && id.value !== '.' && id.value !== '..',
      retry: 0,
    })
  }

  function read(): ReturnType<typeof collection>
  function read(id: MaybeRefOrGetter<string | undefined>): ReturnType<typeof detail>
  function read(...args: [] | [MaybeRefOrGetter<string | undefined>]) {
    return args.length ? detail(args[0]) : collection()
  }

  async function create(input: ProductInput, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 403 })
    const saved = await $firebaseFetch('/api/product', { method: 'POST', body: input, signal })
    void refreshNuxtData(collectionKey)
    return saved
  }

  async function update(id: string, changes: Partial<ProductInput>, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 403 })
    if (!id || id === '.' || id === '..') throw new Error('Invalid Product ID.')
    const keys = [collectionKey, detailKey(id)]
    try {
      const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
      if (saved.id !== id) throw new Error('Unexpected Product response.')
      void refreshNuxtData(keys)
      return saved
    } catch (cause) {
      const code = (cause as { statusCode?: number }).statusCode
      if (!signal?.aborted && (code === 401 || code === 403 || code === 404)) {
        clearNuxtData(keys)
        void refreshNuxtData(keys)
      }
      throw cause
    }
  }

  async function remove(id: string, signal?: AbortSignal): Promise<void> {
    if (!$firebaseFetch) throw createError({ statusCode: 403 })
    if (!id || id === '.' || id === '..') throw new Error('Invalid Product ID.')
    await $firebaseFetch(path(id), { method: 'DELETE', signal })
    clearNuxtData(detailKey(id))
    await refreshNuxtData(collectionKey)
  }

  return { read, create, update, delete: remove }
}
