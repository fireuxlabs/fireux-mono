// packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts
export function useProjectWorkspace(mode?: 'enter') {
  const workspace = useWorkspace('project', mode)
  const projectId = workspace.entityId
  const projectDetail = useProject().detail(projectId)

  return {
    workspace,
    projectId,
    projectDetail,
    project: projectDetail.data,
  }
}
