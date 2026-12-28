// packages/extensions/fireux-products/entities/Product/composables/useProduct.ts
import type { MaybeRefOrGetter } from 'vue'
import type { ProductDocument } from '../shared/product.model'

type ProductInput = Omit<ProductDocument, 'source_app_id' | 'status'>

export function useProduct() {
  const { $firebaseFetch } = useNuxtApp()
  const path = (id: string) => `/api/product/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/product', { retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = toRef(source)
    return useFetch(() => path(id.value ?? ''), {
      enabled: () => !!id.value && id.value !== '.' && id.value !== '..',
      retry: 0,
    })
  }

  function read(): ReturnType<typeof collection>
  function read(id: MaybeRefOrGetter<string | undefined>): ReturnType<typeof detail>
  function read(...args: [] | [MaybeRefOrGetter<string | undefined>]) {
    return args.length ? detail(args[0]) : collection()
  }

  function create(input: ProductInput, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 403 })
    return $firebaseFetch('/api/product', { method: 'POST', body: input, signal })
  }

  function update(id: string, changes: Partial<ProductInput>, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 403 })
    if (!id || id === '.' || id === '..') throw new Error('Invalid Product ID.')
    return $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
  }

  async function remove(id: string, signal?: AbortSignal): Promise<void> {
    if (!$firebaseFetch) throw createError({ statusCode: 403 })
    if (!id || id === '.' || id === '..') throw new Error('Invalid Product ID.')
    await $firebaseFetch(path(id), { method: 'DELETE', signal })
  }

  return { read, create, update, delete: remove }
}
