// packages/extensions/fireux-properties/entities/Property/composables/usePropertyWorkspace.ts
import { propertyIdentityFields } from '../shared/property.model'

export function usePropertyWorkspace() {
  const { entity: property, status, refresh } = useWorkspaceRecord('property', propertyIdentityFields)
  const { create, update } = useProperty()
  return { property, fields: propertyIdentityFields, status, refresh, create, update }
}

export function useWorkspaceIdentity() {
  const { property, ...actions } = usePropertyWorkspace()

  const identity = computed(() => property.value && {
    name: property.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
  return { identity, entity: property, label: 'Property', ...actions }
}
