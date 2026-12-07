// packages/extensions/fireux-kitchens/app/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace() {
  const workspace = useWorkspace('Kitchen')

  return {
    ...workspace,
  }
}
