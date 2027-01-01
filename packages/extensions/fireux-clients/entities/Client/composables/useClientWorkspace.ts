// packages/extensions/fireux-clients/entities/Client/composables/useClientWorkspace.ts
import { clientIdentityFields } from '../shared/client.model'

export function useClientWorkspace() {
  const { entity: client, status, refresh } = useWorkspaceRecord('client', clientIdentityFields)
  const { create, update } = useClient()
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
