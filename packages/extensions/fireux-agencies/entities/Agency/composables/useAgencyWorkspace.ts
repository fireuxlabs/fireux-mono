// packages/extensions/fireux-agencies/entities/Agency/composables/useAgencyWorkspace.ts
export function useAgencyWorkspace() {
  const { entityId } = useWorkspace()

  return useAgency(entityId)
}
