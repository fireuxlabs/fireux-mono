// packages/extensions/fireux-clients/entities/Client/composables/useClientWorkspace.ts
export function useClientWorkspace() {
  const { entityId } = useWorkspace()
  const entity = useClient()
  const detail = entity.read(entityId)

  async function create(signal: AbortSignal) {
    if (entityId.value || signal.aborted) return false
    await entity.create({ name: 'My Client' }, signal)
    return !signal.aborted
  }

  function update(changes: Parameters<typeof entity.update>[1], signal: AbortSignal) {
    if (!entityId.value || detail.data.value?.id !== entityId.value) throw new Error('Client unavailable.')
    return entity.update(entityId.value, changes, signal)
  }

  return { ...detail, client: detail.data, create, update }
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { data: client } = useClient().read(entityId)

  return computed(() => client.value && {
    name: client.value.name,
    avatar: { icon: 'i-lucide-building-2' },
  })
}
