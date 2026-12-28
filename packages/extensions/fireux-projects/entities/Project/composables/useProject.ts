// packages/extensions/fireux-projects/entities/Project/composables/useProject.ts
import type { MaybeRefOrGetter } from 'vue'
import type { Project, ProjectCreationInput } from '../shared/project.model'

export function useProject() {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const path = (id: string) => `/api/project/${encodeURIComponent(id)}` as const
  const key = (id: string) => `project:detail:${user.value?.uid ?? ''}:${path(id)}`

  const collectionKey = () => `project:collection:${user.value?.uid ?? ''}`

  function collection() {
    return useFirebaseFetch('/api/project', { key: collectionKey })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = toRef(source)
    return useFirebaseFetch(() => path(id.value ?? ''), {
      key: () => key(id.value ?? ''),
      enabled: () => !!id.value && id.value !== '.' && id.value !== '..',
    })
  }

  function read(): ReturnType<typeof collection>
  function read(id: MaybeRefOrGetter<string | undefined>): ReturnType<typeof detail>
  function read(...args: [] | [MaybeRefOrGetter<string | undefined>]) {
    return args.length ? detail(args[0]) : collection()
  }

  async function create(input: ProjectCreationInput, signal?: AbortSignal) {
    const saved = await $firebaseFetch('/api/project', { method: 'POST', body: input, signal })
    if (!saved) throw new Error('Project creation returned no project.')
    void refreshNuxtData(collectionKey())
    return saved
  }

  async function update(id: string, changes: Partial<Project>, signal?: AbortSignal) {
    if (!id || id === '.' || id === '..') throw new Error('Invalid Project ID.')
    const keys = [collectionKey(), key(id)]
    try {
      const saved = await $firebaseFetch(path(id), { method: 'PATCH', body: changes, signal })
      if (saved.id !== id) throw new Error('Unexpected Project response.')
      void refreshNuxtData(keys)
      return saved
    } catch (cause) {
      const code = (cause as { statusCode?: number }).statusCode
      if (!signal?.aborted && (code === 401 || code === 403 || code === 404)) {
        clearNuxtData(keys)
        void refreshNuxtData(keys)
      }
      throw cause
    }
  }

  async function remove(id: string, signal?: AbortSignal): Promise<void> {
    if (!id || id === '.' || id === '..') throw new Error('Invalid Project ID.')
    const list = collectionKey()
    const detail = key(id)
    await $firebaseFetch(path(id), { method: 'DELETE', signal })
    clearNuxtData(detail)
    await refreshNuxtData(list)
  }

  return { read, create, update, delete: remove }
}
