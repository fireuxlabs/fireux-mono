// packages/extensions/fireux-kitchens/entities/Menu/composables/useKitchenMenuWorkspace.ts
export function useKitchenMenuWorkspace() {
  const { kitchenId } = useKitchenWorkspace()
  return { kitchenId }
}
