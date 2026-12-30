// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace() {
  const { entityId } = useWorkspace()
  const detail = useKitchen().read(entityId)

  return {
    ...detail, kitchen: detail.data, entityId,
    menus: useMenu(entityId),
    items: useItem(entityId),
  }
}

export function useWorkspaceIdentity() {
  const { entityId } = useWorkspace()
  const { data: kitchen } = useKitchen().read(entityId)

  return computed(() => kitchen.value && {
    name: kitchen.value.name,
    avatar: { icon: 'i-lucide-chef-hat' },
  })
}
