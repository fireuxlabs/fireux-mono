// packages/extensions/fireux-projects/entities/Project/composables/useProject.ts
import type { MaybeRefOrGetter } from 'vue'
import { readIdentity } from 'fireux-workspace/identity'
import { projectIdentityFields, type ProjectCreate, type ProjectUpdate } from '../shared/project.model'

type Source = MaybeRefOrGetter<string | undefined>

export function useProject() {
  const { $firebaseFetch } = useNuxtApp()
  const collectionKey = 'project:collection'
  const detailKey = (id: string) => `project:detail:${id}`
  const path = (id: string) => `/api/project/${encodeURIComponent(id)}` as const

  function collection() {
    return useFetch('/api/project', { key: collectionKey, credentials: 'omit', retry: 0 })
  }

  function detail(source: Source) {
    const id = computed(() => toValue(source))
    return useFetch(() => path(id.value ?? ''), {
      key: () => detailKey(id.value ?? ''),
      dedupe: 'defer',
      enabled: () => isFirestoreDocumentId(id.value),
      credentials: 'omit',
      retry: 0,
    })
  }

  function live(source: Source) {
    return useFirestoreDocument('projects', source, (id, data) =>
      readIdentity(id, data, projectIdentityFields))
  }

  function read(): ReturnType<typeof collection>
  function read(id: Source): ReturnType<typeof detail>
  function read(id: Source, mode: 'live'): ReturnType<typeof live>
  function read(...args: [] | [Source, 'live'?]) {
    if (!args.length) return collection()
    return args[1] === 'live' ? live(args[0]) : detail(args[0])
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
