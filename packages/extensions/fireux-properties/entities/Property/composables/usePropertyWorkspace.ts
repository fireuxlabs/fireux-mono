// packages/extensions/fireux-properties/entities/Property/composables/usePropertyWorkspace.ts
export function usePropertyWorkspace() {
  const { entityId } = useWorkspace()

  return useProperty(entityId)
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { property } = useProperty(entityId)

  return computed(() => property.value && {
    name: property.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
}
