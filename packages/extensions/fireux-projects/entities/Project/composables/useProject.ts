// packages/extensions/fireux-projects/entities/Project/composables/useProject.ts
import type { MaybeRefOrGetter } from 'vue'
import type { ProjectCreate, ProjectUpdate } from '../shared/project.model'

export function useProject() {
  const { $firebaseFetch } = useNuxtApp()
  const collectionKey = 'project:collection'
  const detailKey = (id: string) => `project:detail:${id}`
  const path = (id: string) => `/api/project/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/project', { key: collectionKey, credentials: 'omit', retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    return useFetch(() => path(id.value ?? ''), {
      key: () => detailKey(id.value ?? ''),
      dedupe: 'defer',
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

  async function create(input: ProjectCreate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    const saved = await $firebaseFetch('/api/project', { method: 'POST', body: input, signal })
    void refreshNuxtData(collectionKey)
    return saved
  }

  async function update(id: string, changes: ProjectUpdate, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
    if (saved.id !== id) throw new Error('Unexpected Project response.')
    void refreshNuxtData([collectionKey, detailKey(id)])
    return saved
  }

  async function remove(id: string, signal?: AbortSignal) {
    if (!$firebaseFetch) throw createError({ statusCode: 401 })
    if (!isFirestoreDocumentId(id)) throw createError({ statusCode: 404 })
    await $firebaseFetch(path(id), { method: 'DELETE', signal })
    clearNuxtData(detailKey(id))
    void refreshNuxtData(collectionKey)
  }

  return { read, create, update, delete: remove }
}
