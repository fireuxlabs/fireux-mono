// packages/extensions/fireux-kitchens/entities/Kitchen/records/Item/composables/useKitchenItemWorkspace.ts
export function useKitchenItemWorkspace() {
  const { kitchenId } = useKitchenWorkspace()
  return { kitchenId }
}
