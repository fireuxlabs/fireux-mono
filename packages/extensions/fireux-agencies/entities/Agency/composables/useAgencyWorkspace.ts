// packages/extensions/fireux-agencies/entities/Agency/composables/useAgencyWorkspace.ts
import { agencyIdentityFields } from '../shared/agency.model'

export function useAgencyWorkspace() {
  const { entity: agency, status, refresh } = useWorkspaceRecord('agency', agencyIdentityFields)
  const { create, update } = useAgency()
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
