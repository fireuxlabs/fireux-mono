// packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts
export function useProjectWorkspace() {
  const { entityId } = useWorkspace()
  const detail = useProject().read(entityId)

  return { ...detail, project: detail.data }
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { data: project } = useProject().read(entityId)

  return computed(() => project.value && {
    name: project.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
}
