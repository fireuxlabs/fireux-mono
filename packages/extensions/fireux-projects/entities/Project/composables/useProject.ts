// packages/extensions/fireux-projects/entities/Project/composables/useProject.ts
import type { MaybeRefOrGetter } from 'vue'

export function useProject(id: MaybeRefOrGetter<string | undefined>) {
  const detail = useProjectDetail(id)

  return { detail }
}

function useProjectDetail(projectId: MaybeRefOrGetter<string | undefined>) {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const id = computed(() => toValue(projectId))
  const encodedId = computed(() => encodeURIComponent(id.value ?? ''))

  const { data, status, error } = useFetch(() => `/api/project/${encodedId.value}/detail` as const, {
    $fetch: $firebaseFetch,
    key: () => `project:detail:${uid.value ?? ''}:${encodedId.value}`,
    server: false,
    serialize: false,
    enabled: () => !!uid.value && !!id.value && id.value !== '.' && id.value !== '..',
    dedupe: 'defer',
  })

  return {
    data: computed(() => {
      const current = data.value
      return status.value === 'success' && current?.id === id.value
        ? current
        : undefined
    }),
    status,
    error,
  }
}
