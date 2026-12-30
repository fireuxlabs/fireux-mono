// packages/extensions/fireux-properties/entities/Property/composables/useProperty.ts
import type { MaybeRefOrGetter } from 'vue'

export function useProperty() {
  function collection() {
    return useFetch('/api/property', { key: 'property:collection', credentials: 'omit', retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    const url = () => `/api/property/${encodeURIComponent(id.value ?? '')}` as const
    return useFetch(url, {
      key: () => `property:detail:${url()}`,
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

  return { read }
}
