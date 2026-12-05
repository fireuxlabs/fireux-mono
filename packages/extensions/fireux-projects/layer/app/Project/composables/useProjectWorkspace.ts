// packages/extensions/fireux-projects/layer/app/Project/composables/useProjectWorkspace.ts
import { useProject } from './useProject'

export function useProjectWorkspace(id?: string) {
  const project = useProject({ id })

  function ecosystems() {
    return useAuthRead(id ? `/api/project/${encodeURIComponent(id)}/ecosystems` : undefined)
  }

  return { project, capabilities: { ecosystems } }
}
