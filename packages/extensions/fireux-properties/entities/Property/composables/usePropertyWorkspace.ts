// packages/extensions/fireux-properties/entities/Property/composables/usePropertyWorkspace.ts
export function usePropertyWorkspace() {
  const { entityId } = useWorkspace()
  const { read, create, update } = useProperty()
  const { data, status, refresh } = read(entityId)
  const property = computed(() => status.value === 'success' && data.value?.id === entityId.value
    ? data.value
    : undefined)

  return { property, status, refresh, create, update }
}

export function useWorkspaceIdentity() {
  const { property } = usePropertyWorkspace()

  return computed(() => property.value && {
    name: property.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
}
