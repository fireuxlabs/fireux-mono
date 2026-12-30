// packages/extensions/fireux-clients/entities/Client/composables/useClientWorkspace.ts
export function useClientWorkspace() {
  const { entityId } = useWorkspace()
  const detail = useClient().read(entityId)

  return { ...detail, client: detail.data }
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { data: client } = useClient().read(entityId)

  return computed(() => client.value && {
    name: client.value.name,
    avatar: { icon: 'i-lucide-building-2' },
  })
}
