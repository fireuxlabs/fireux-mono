// packages/extensions/fireux-projects/entities/Project/composables/useProject.ts
import type { MaybeRefOrGetter } from 'vue'

export function useProject(source: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const id = toRef(source)
  const path = computed(() => `/api/project/${encodeURIComponent(id.value ?? '')}` as const)

  const { data, status, error, refresh } = useFetch(path, {
    $fetch: $firebaseFetch,
    key: () => `project:detail:${user.value?.uid ?? ''}:${path.value}`,
    server: false,
    serialize: false,
    enabled: () => !!user.value && !!id.value && id.value !== '.' && id.value !== '..',
    dedupe: 'defer',
  })

  const project = computed(() =>
    user.value && status.value === 'success' && data.value?.id === id.value ? data.value : undefined,
  )

  return { project, status, error, refresh }
}

export type ProjectCreationInput = { name: string; description?: string }

export function useProjectCollection() {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const { data, status, error, refresh } = useFetch('/api/project', {
    $fetch: $firebaseFetch,
    key: () => `project:collection:${user.value?.uid ?? ''}`,
    server: false,
    serialize: false,
    enabled: () => !!user.value,
    dedupe: 'defer',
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
