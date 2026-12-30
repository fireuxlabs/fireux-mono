// packages/extensions/fireux-kitchens/entities/Menu/composables/useMenu.ts
import type { MaybeRefOrGetter } from 'vue'

export function useMenu(parent: MaybeRefOrGetter<string | undefined>) {
  const kitchenId = computed(() => toValue(parent))
  const path = () => `/api/kitchen/${encodeURIComponent(kitchenId.value ?? '')}/menus` as const

  function collection() {
    return useFirebaseFetch(path, {
      enabled: () => isFirestoreDocumentId(kitchenId.value),
      retry: 0,
    })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    const url = () => `${path()}/${encodeURIComponent(id.value ?? '')}` as const
    return useFirebaseFetch(url, {
      enabled: () => isFirestoreDocumentId(kitchenId.value) && isFirestoreDocumentId(id.value),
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
