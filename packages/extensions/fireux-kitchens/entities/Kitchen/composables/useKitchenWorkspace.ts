// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
import { kitchenIdentityFields } from '../shared/kitchen.model'

export function useKitchenWorkspace() {
  const { app } = useAppConfig()
  const { workspace, entityId, refresh } = useWorkspace()
  const { read, create, update } = useKitchen()
  const id = () => app.workspace === 'kitchen' && workspace.value === 'kitchen' ? entityId.value : undefined
  const { data: kitchen, status } = read(id, 'live')
  return { kitchen, fields: kitchenIdentityFields, status, refresh, create, update }
}

export function useWorkspaceIdentity() {
  const { kitchen, ...actions } = useKitchenWorkspace()

  const identity = computed(() => kitchen.value && {
    name: kitchen.value.name,
    avatar: { icon: 'i-lucide-chef-hat' },
  })
  return { identity, entity: kitchen, label: 'Kitchen', ...actions }
}
