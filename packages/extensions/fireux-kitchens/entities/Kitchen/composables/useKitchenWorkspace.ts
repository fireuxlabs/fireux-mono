// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
import { kitchenIdentityFields } from '../shared/kitchen.model'

export function useKitchenWorkspace() {
  const { entity: kitchen, status, refresh } = useWorkspaceRecord('kitchen', kitchenIdentityFields)
  const { create, update } = useKitchen()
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
