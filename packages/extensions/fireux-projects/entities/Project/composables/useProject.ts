// packages/extensions/fireux-projects/entities/Project/composables/useProject.ts
import type { MaybeRefOrGetter } from 'vue'

export function useProject() {
  function collection() {
    return useFetch('/api/project', { key: 'project:collection', credentials: 'omit', retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    const url = () => `/api/project/${encodeURIComponent(id.value ?? '')}` as const
    return useFetch(url, {
      key: () => `project:detail:${url()}`,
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
