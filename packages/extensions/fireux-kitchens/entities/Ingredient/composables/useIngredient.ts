// packages/extensions/fireux-kitchens/entities/Ingredient/composables/useIngredient.ts
import type { MaybeRefOrGetter } from 'vue'
import type { IngredientCreate, IngredientUpdate } from '../shared/ingredient.model'

export function useIngredient() {
  const { $firebaseFetch } = useNuxtApp()
  const collectionKey = 'ingredient:collection'
  const detailKey = (id: string) => `ingredient:detail:${id}`
  const path = (id: string) => `/api/ingredient/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/ingredient', { key: collectionKey, credentials: 'omit', retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    return useFetch(() => path(id.value ?? ''), {
      key: () => detailKey(id.value ?? ''),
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

  async function create(input: IngredientCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    const saved = await $firebaseFetch('/api/ingredient', { method: 'POST', body: input, signal })
    void refreshNuxtData(collectionKey)
    return saved
  }

  async function update(id: string, changes: IngredientUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected Ingredient response.')
    void refreshNuxtData([collectionKey, detailKey(id)])
    return saved
  }

  return { read, create, update }
}
