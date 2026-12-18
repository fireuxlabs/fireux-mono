// packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts
export function useProjectWorkspace() {
  const workspace = useWorkspace()
  const project = useProject()

  const projectId = computed(() =>
    workspace.myWorkspaces.value?.find(ref => ref.type === 'project')?.id,
  )

  const projectDetail = project.detail(projectId)

  return {
    ...workspace,
    projectId,
    projectDetail,
    provision: project.provision,
    error: computed(() => workspace.error.value ?? projectDetail.error.value),

    // Project-specific capabilities
  }
}
