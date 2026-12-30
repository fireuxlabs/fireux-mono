// packages/extensions/fireux-kitchens/entities/Recipe/composables/useRecipe.ts
import type { MaybeRefOrGetter } from 'vue'

export function useRecipe() {
  function collection() {
    return useFirebaseFetch('/api/recipe', { retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    const url = () => `/api/recipe/${encodeURIComponent(id.value ?? '')}` as const
    return useFirebaseFetch(url, {
      enabled: () => isFirestoreDocumentId(id.value),
      retry: 0,
    })
  }

  function read(): ReturnType<typeof collection>
  function read(id: MaybeRefOrGetter<string | undefined>): ReturnType<typeof detail>
  function read(...args: [] | [MaybeRefOrGetter<string | undefined>]) {
    return args.length ? detail(args[0]) : collection()
  }

  return { read }
}
