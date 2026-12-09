// packages/extensions/fireux-projects/entities/Project/composables/useProject.ts
export function useProject(id: string) {
  const detail = useProjectDetail(id)

  return { detail }
}

function useProjectDetail(id: string) {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const encodedId = encodeURIComponent(id)

  const { data, status, error } = useFetch(`/api/project/${encodedId}/detail` as const, {
    $fetch: $firebaseFetch,
    key: () => `project:detail:${uid.value ?? ''}:${encodedId}`,
    server: false,
    serialize: false,
    enabled: () => !!uid.value && !!id && id !== '.' && id !== '..',
    dedupe: 'defer',
  })

  return {
    data: computed(() => {
      const current = data.value
      return status.value === 'success' && current?.id === id
        ? current
        : undefined
    }),
    status,
    error,
  }
}
