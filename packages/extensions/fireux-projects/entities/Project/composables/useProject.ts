// packages/extensions/fireux-projects/entities/Project/composables/useProject.ts
import type { MaybeRefOrGetter } from 'vue'

export type ProjectCreationInput = { name: string; description?: string }

export function useProject() {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()

  function collection() {
    const { data, status, error, refresh } = useFetch('/api/project', {
      $fetch: $firebaseFetch,
      key: () => `project:collection:${uid.value ?? ''}`,
      server: false,
      serialize: false,
      enabled: () => !!uid.value,
      dedupe: 'defer',
    })

    const creation = shallowRef<AbortController>()
    function cancelCreation() {
      creation.value?.abort()
      creation.value = undefined
    }
    watch(uid, cancelCreation, { flush: 'sync' })
    onScopeDispose(cancelCreation)

    async function create(input: ProjectCreationInput) {
      if (!uid.value || creation.value) return
      const request = new AbortController()
      creation.value = request
      try {
        const project = await $firebaseFetch('/api/project', { method: 'POST', body: input, signal: request.signal })
        if (!request.signal.aborted) return project
      } finally {
        if (creation.value === request) creation.value = undefined
      }
    }

    return {
      data: computed(() => uid.value && status.value === 'success' ? data.value : undefined),
      status, error, refresh, create,
      creating: computed(() => !!creation.value),
    }
  }

  function detail(projectId: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(projectId))
    const path = computed(() => `/api/project/${encodeURIComponent(id.value ?? '')}` as const)
    const { data, status, error, refresh } = useFetch(path, {
      $fetch: $firebaseFetch,
      key: () => `project:detail:${uid.value ?? ''}:${path.value}`,
      server: false,
      serialize: false,
      enabled: () => !!uid.value && !!id.value && id.value !== '.' && id.value !== '..',
      dedupe: 'defer',
    })

    return {
      data: computed(() => uid.value && status.value === 'success' && data.value?.id === id.value
        ? data.value : undefined),
      status, error, refresh,
    }
  }

  function provision(signal: AbortSignal) {
    return $firebaseFetch('/api/project/workspace/provision', { method: 'POST', signal })
  }

  return { collection, detail, provision }
}
