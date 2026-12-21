// packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts
export function useProjectWorkspace() {
  const { entityId } = useWorkspace()

  return useProject(entityId)
}
