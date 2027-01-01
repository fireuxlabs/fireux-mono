// packages/extensions/fireux-businesses/entities/Business/composables/useBusinessWorkspace.ts
export function useBusinessWorkspace() {
  const { workspace, entityId } = useWorkspace()
  const { read, create, update } = useBusiness()
  const { data, status, refresh } = read(() => workspace.value === 'business' ? entityId.value : undefined)
  const business = computed(() => workspace.value === 'business' && status.value === 'success' && data.value?.id === entityId.value
    ? data.value
    : undefined)

  return { business, status, refresh, create, update }
}
