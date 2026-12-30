// packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts
export function useProjectWorkspace() {
  const { entityId } = useWorkspace()
  const { read, create, update } = useProject()
  const { data, status, refresh } = read(entityId)
  const project = computed(() => status.value === 'success' && data.value?.id === entityId.value
    ? data.value
    : undefined)

  return { project, status, refresh, create, update }
}

export function useWorkspaceIdentity() {
  const { project } = useProjectWorkspace()

  return computed(() => project.value && {
    name: project.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
}
