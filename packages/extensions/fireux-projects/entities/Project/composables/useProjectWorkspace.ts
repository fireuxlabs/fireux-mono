// packages/extensions/fireux-projects/entities/Project/composables/useProjectWorkspace.ts
export function useProjectWorkspace() {
  const { entityId } = useWorkspace()
  const { $firebaseFetch } = useNuxtApp()
  const entity = useProject()
  const detail = entity.read(entityId)

  async function create(signal: AbortSignal) {
    if (entityId.value || signal.aborted) return false
    await $firebaseFetch('/api/project', { method: 'POST', signal })
    return !signal.aborted
  }

  function update(changes: Parameters<typeof entity.update>[1], signal: AbortSignal) {
    if (!entityId.value || detail.data.value?.id !== entityId.value) throw new Error('Project unavailable.')
    return entity.update(entityId.value, changes, signal)
  }

  return { ...detail, project: detail.data, create, update }
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { data: project } = useProject().read(entityId)

  return computed(() => project.value && {
    name: project.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
}
