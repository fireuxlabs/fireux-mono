// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace() {
  const workspace = useWorkspace()
  const kitchenId = computed(() => workspace.appUser.detail.data.value?.myKitchens[0])

  return {
    ...workspace,
    kitchenId,
    detail: () => useKitchen(kitchenId).detail,
  }
}
