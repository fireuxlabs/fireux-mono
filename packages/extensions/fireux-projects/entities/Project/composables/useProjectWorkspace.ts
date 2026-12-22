// packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts
export function useProjectWorkspace() {
  const { entityId } = useWorkspace()

  return useProject(entityId)
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { project } = useProject(entityId)

  return computed(() => project.value && {
    name: project.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
}
