// packages/extensions/fireux-projects/layer/app/Project/composables/useProjectWorkspace.ts
export function useProjectWorkspace() {
  function ecosystems(id?: string) {
    const { $firebaseFetch } = useNuxtApp()
    const session = useAuth()
    const uid = session?.accountId.value
    const path = `/api/project/${encodeURIComponent(id ?? '')}/ecosystems` as const
    return useFetch(path, {
      $fetch: $firebaseFetch,
      key: `${uid ?? ''}:${path}`,
      server: false,
      serialize: false,
      enabled: () => Boolean(id && uid && uid === session?.accountId.value),
      watch: false,
      dedupe: 'defer',
    })
  }

  return { ...useWorkspace('Project'), capabilities: { ecosystems } }
}
