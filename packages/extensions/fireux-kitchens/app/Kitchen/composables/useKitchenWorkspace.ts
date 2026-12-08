// packages/extensions/fireux-kitchens/app/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace() {
  const workspace = useWorkspace()
  const kitchen = useKitchen()

  return {
    ...workspace,
    kitchen,
  }
}
