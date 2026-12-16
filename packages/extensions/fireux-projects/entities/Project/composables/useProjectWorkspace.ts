// packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts
export function useProjectWorkspace() {
  const workspace = useWorkspace()
  const { appUserDetail } = workspace
  const projectId = computed(() =>
    appUserDetail.data.value?.myWorkspaces.find(ref => ref.type === 'project')?.id,
  )
  const project = useProject()
  const projectDetail = project.detail(projectId)

  return {
    ...workspace,
    projectId,
    projectDetail,
    provision: project.provision,
    error: computed(() => appUserDetail.error.value ?? projectDetail.error.value),
  }
}
