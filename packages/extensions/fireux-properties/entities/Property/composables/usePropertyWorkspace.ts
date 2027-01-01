// packages/extensions/fireux-properties/entities/Property/composables/usePropertyWorkspace.ts
import PropertyCell from '../components/Cell.vue'
import { propertyIdentityFields } from '../shared/property.model'

export function usePropertyWorkspace() {
  const { app } = useAppConfig()
  const { workspace, entityId, refresh } = useWorkspace()
  const { read, create, update } = useProperty()
  const id = () => app.workspace === 'property' && workspace.value === 'property' ? entityId.value : undefined
  const { data: property, status } = read(id, 'live')
  return { property, fields: propertyIdentityFields, status, refresh, create, update }
}

export function useWorkspaceIdentity() {
  const { property, ...actions } = usePropertyWorkspace()

  const identity = computed(() => property.value && {
    name: property.value.name,
    avatar: { icon: 'i-lucide-house' },
  })
  const Cell = (props: { logoSrc?: string }) => property.value && h(PropertyCell, { ...props, property: property.value, to: false })
  return { identity, Cell, entity: property, label: 'Property', ...actions }
}
