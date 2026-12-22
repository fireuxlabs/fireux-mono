// packages/extensions/fireux-clients/entities/Client/composables/useClientWorkspace.ts
export function useClientWorkspace() {
  const { entityId } = useWorkspace()

  return useClient(entityId)
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { client } = useClient(entityId)

  return computed(() => client.value && {
    name: client.value.name,
    avatar: { icon: 'i-lucide-building-2' },
  })
}
