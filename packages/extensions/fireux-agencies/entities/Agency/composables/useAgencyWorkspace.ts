// packages/extensions/fireux-agencies/entities/Agency/composables/useAgencyWorkspace.ts
import { agencyIdentityFields } from '../shared/agency.model'

export function useAgencyWorkspace() {
  const { app } = useAppConfig()
  const { workspace, entityId, refresh } = useWorkspace()
  const { read, create, update } = useAgency()
  const id = () => app.workspace === 'agency' && workspace.value === 'agency' ? entityId.value : undefined
  const { data: agency, status } = read(id, 'live')
  return { agency, fields: agencyIdentityFields, status, refresh, create, update }
}

export function useWorkspaceIdentity() {
  const { agency, ...actions } = useAgencyWorkspace()

  const identity = computed(() => agency.value && {
    name: agency.value.name,
    avatar: { icon: 'i-lucide-building-2' },
  })
  return { identity, entity: agency, label: 'Agency', ...actions }
}
