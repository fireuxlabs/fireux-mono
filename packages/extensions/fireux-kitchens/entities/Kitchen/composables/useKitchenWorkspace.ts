// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace() {
  const { entityId } = useWorkspace()

  return {
    ...useKitchen(entityId),
    menus: useKitchenMenu(entityId),
    items: useKitchenItem(entityId),
  }
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { kitchen } = useKitchen(entityId)

  return computed(() => kitchen.value && {
    name: kitchen.value.name,
    avatar: { src: kitchen.value.identity?.logo, icon: 'i-lucide-chef-hat' },
  })
}
