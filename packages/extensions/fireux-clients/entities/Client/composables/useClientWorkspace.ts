// packages/extensions/fireux-clients/entities/Client/composables/useClientWorkspace.ts
export function useClientWorkspace() {
  const { entityId } = useWorkspace()
  const { read, create, update } = useClient()
  const { data, status, refresh } = read(entityId)
  const client = computed(() => status.value === 'success' && data.value?.id === entityId.value
    ? data.value
    : undefined)

  return { client, status, refresh, create, update }
}

export function useWorkspaceIdentity() {
  const { client } = useClientWorkspace()

  return computed(() => client.value && {
    name: client.value.name,
    avatar: { icon: 'i-lucide-building-2' },
  })
}
