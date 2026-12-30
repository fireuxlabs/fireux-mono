// packages/extensions/fireux-properties/entities/Property/composables/usePropertyWorkspace.ts
export function usePropertyWorkspace() {
  const { entityId } = useWorkspace()
  const detail = useProperty().read(entityId)

  return { ...detail, property: detail.data }
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { data: property } = useProperty().read(entityId)

  return computed(() => property.value && {
    name: property.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
}
