export function useProjectWorkspace() {
  const workspace = useWorkspace('project')
  const projectId = workspace.entityId
  const projectDetail = useProject().detail(projectId)

  return { workspace, projectId, projectDetail, project: projectDetail.data }
}
