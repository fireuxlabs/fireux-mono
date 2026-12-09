// packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts
export function useProjectWorkspace(id: string) {
  const workspace = useWorkspace()
  const project = useProject(id)

  return { ...workspace, project }
}
