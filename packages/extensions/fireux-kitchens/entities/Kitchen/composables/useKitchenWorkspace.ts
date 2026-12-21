// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace() {
  const { entityId } = useWorkspace()

  return {
    ...useKitchen(entityId),
    menus: useKitchenMenu(entityId),
    items: useKitchenItem(entityId),
  }
}
