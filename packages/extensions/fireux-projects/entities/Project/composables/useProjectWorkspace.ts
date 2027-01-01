// packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts
import { projectIdentityFields } from '../shared/project.model'

export function useProjectWorkspace() {
  const { entity: project, status, refresh } = useWorkspaceRecord('project', projectIdentityFields)
  const { create, update } = useProject()
  return { project, fields: projectIdentityFields, status, refresh, create, update }
}
