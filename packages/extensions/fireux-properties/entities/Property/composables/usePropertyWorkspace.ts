// packages/extensions/fireux-properties/entities/Property/composables/usePropertyWorkspace.ts
export function usePropertyWorkspace() {
  const { entityId } = useWorkspace()

  return useProperty(entityId)
}
