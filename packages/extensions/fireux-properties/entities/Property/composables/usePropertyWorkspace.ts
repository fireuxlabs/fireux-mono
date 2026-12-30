// packages/extensions/fireux-properties/entities/Property/composables/usePropertyWorkspace.ts
export function usePropertyWorkspace() {
  const { entityId } = useWorkspace()
  const entity = useProperty()
  const detail = entity.read(entityId)

  async function create(signal: AbortSignal) {
    if (entityId.value || signal.aborted) return false
    await entity.create({ name: 'My Property' }, signal)
    return !signal.aborted
  }

  function update(changes: Parameters<typeof entity.update>[1], signal: AbortSignal) {
    if (!entityId.value || detail.data.value?.id !== entityId.value) throw new Error('Property unavailable.')
    return entity.update(entityId.value, changes, signal)
  }

  return { ...detail, property: detail.data, create, update }
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { data: property } = useProperty().read(entityId)

  return computed(() => property.value && {
    name: property.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
}
