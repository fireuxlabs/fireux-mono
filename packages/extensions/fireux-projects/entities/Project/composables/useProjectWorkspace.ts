// packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts
import { projectIdentityFields } from '../shared/project.model'

export function useProjectWorkspace() {
  const { app } = useAppConfig()
  const { workspace, entityId, refresh } = useWorkspace()
  const { read, create, update } = useProject()
  const id = () => app.workspace === 'project' && workspace.value === 'project' ? entityId.value : undefined
  const { data: project, status } = read(id, 'live')
  return { project, fields: projectIdentityFields, status, refresh, create, update }
}
