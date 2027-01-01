// packages/extensions/fireux-clients/entities/Client/composables/useClientWorkspace.ts
import { clientIdentityFields } from '../shared/client.model'

export function useClientWorkspace() {
  const { app } = useAppConfig()
  const { workspace, entityId, refresh } = useWorkspace()
  const { read, create, update } = useClient()
  const id = () => app.workspace === 'client' && workspace.value === 'client' ? entityId.value : undefined
  const { data: client, status } = read(id, 'live')
  return { client, fields: clientIdentityFields, status, refresh, create, update }
}

export function useWorkspaceIdentity() {
  const { client, ...actions } = useClientWorkspace()

  const identity = computed(() => client.value && {
    name: client.value.name,
    avatar: { icon: 'i-lucide-building-2' },
  })
  return { identity, entity: client, label: 'Client', ...actions }
}
