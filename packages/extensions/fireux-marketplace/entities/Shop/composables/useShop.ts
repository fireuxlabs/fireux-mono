// packages/extensions/fireux-marketplace/entities/Shop/composables/useShop.ts
import type { MaybeRefOrGetter } from 'vue'
import type { ShopCreate, ShopUpdate } from '../shared/shop.model'

export function useShop() {
  const { $firebaseFetch } = useNuxtApp()
  const path = (id: string) => `/api/shop/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/shop', { key: 'shop:collection', credentials: 'omit', retry: 0 })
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

  async function create(input: ShopCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    return $firebaseFetch('/api/shop', { method: 'POST', body: input, signal })
  }

  async function update(id: string, changes: ShopUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected Shop response.')
    return saved
  }

  return { read, create, update }
}
