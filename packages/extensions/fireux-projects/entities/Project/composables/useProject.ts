// packages/extensions/fireux-projects/entities/Project/composables/useProject.ts
import type { MaybeRefOrGetter } from 'vue'
import type { ProjectRead, ProjectUpdate } from '../shared/project.model'

export function useProject() {
  const nuxt = useNuxtApp()
  const detailKey = (id: string) => `project:detail:${id}`

  function collection() {
    return useFetch('/api/project', { key: 'project:collection', credentials: 'omit', retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    const url = () => `/api/project/${encodeURIComponent(id.value ?? '')}` as const
    return useFetch(url, {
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

  async function update(id: string, changes: ProjectUpdate, signal?: AbortSignal) {
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 400, statusMessage: 'Invalid Project ID' })
    if (!nuxt.$firebaseFetch) throw createError({ statusCode: 503 })
    const saved: ProjectRead = await nuxt.$firebaseFetch(`/api/project/${encodeURIComponent(id)}`, {
      method: 'PATCH', body: changes, signal,
    })
    if (saved.id !== id) throw createError({ statusCode: 502, statusMessage: 'Unexpected Project ID' })
    const keys = ['project:collection', detailKey(id)]
    try {
      await nuxt.runWithContext(() => refreshNuxtData(keys))
    } catch {
      nuxt.runWithContext(() => clearNuxtData(keys))
    }
    return saved
  }

  return { read, update }
}
