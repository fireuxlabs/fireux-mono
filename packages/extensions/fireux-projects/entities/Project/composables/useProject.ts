// packages/extensions/fireux-projects/entities/Project/composables/useProject.ts
import type { WorkspaceEntity } from 'fireux-workspace/entity'
import type { MaybeRefOrGetter } from 'vue'

export function useProject(source: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const id = toRef(source)
  const path = computed(() => `/api/project/${encodeURIComponent(id.value ?? '')}` as const)
  const scopeKey = computed(() => `project:detail:${user.value?.uid ?? ''}:${path.value}`)

  const { data, status, error, refresh, clear } = useFirebaseFetch(path, {
    key: scopeKey,
    enabled: () => !!user.value && !!id.value && id.value !== '.' && id.value !== '..',
  })

  const project = computed(() =>
    user.value && status.value === 'success' && data.value?.id === id.value ? data.value : undefined,
  )

  async function create(signal: AbortSignal): Promise<boolean> {
    const uid = user.value?.uid
    if (!uid || id.value || signal.aborted) return false
    await $firebaseFetch('/api/project', { method: 'POST', signal })
    return !signal.aborted && user.value?.uid === uid
  }

  async function update(changes: Partial<WorkspaceEntity>, signal: AbortSignal) {
    if (signal.aborted) return
    if (!project.value) throw new Error('Project editing is unavailable.')
    const scope = scopeKey.value
    try {
      const saved = await $firebaseFetch(path.value, { method: 'PATCH', body: changes, signal })
      if (signal.aborted || scope !== scopeKey.value || !project.value) return
      data.value = { ...project.value, ...saved }
      return saved
    } catch (cause) {
      const code = (cause as { statusCode?: number })?.statusCode
      if (!signal.aborted && scope === scopeKey.value && (code === 401 || code === 403 || code === 404)) {
        clear()
        error.value = createError({ statusCode: code })
        status.value = 'error'
      }
      throw cause
    }
  }

  return { project, status, error, refresh, create, update }
}

export type ProjectCreationInput = { name: string; description?: string }

export function useProjectCollection() {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const { data, status, error, refresh } = useFirebaseFetch('/api/project', {
    key: () => `project:collection:${user.value?.uid ?? ''}`,
    enabled: () => !!user.value,
  })

  const creation = shallowRef<AbortController>()
  function cancelCreation() {
    creation.value?.abort()
    creation.value = undefined
  }
  watch(() => user.value?.uid, cancelCreation, { flush: 'sync' })
  onScopeDispose(cancelCreation)

  async function create(input: ProjectCreationInput) {
    if (!user.value || creation.value) return
    const request = new AbortController()
    creation.value = request
    try {
      const project = await $firebaseFetch('/api/project', { method: 'POST', body: input, signal: request.signal })
      if (!request.signal.aborted && project) return project
    } finally {
      if (creation.value === request) creation.value = undefined
    }
  }

  return {
    projects: computed(() => user.value && status.value === 'success' ? data.value : undefined),
    status, error, refresh, create,
    creating: computed(() => !!creation.value),
  }
}
