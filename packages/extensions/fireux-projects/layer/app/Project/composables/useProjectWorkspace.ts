// packages/extensions/fireux-projects/layer/app/Project/composables/useProjectWorkspace.ts
import { useProject } from './useProject'

export function useProjectWorkspace(id?: string) {
  const project = useProject({ id })

  function ecosystems() {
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

  return { project, capabilities: { ecosystems } }
}
