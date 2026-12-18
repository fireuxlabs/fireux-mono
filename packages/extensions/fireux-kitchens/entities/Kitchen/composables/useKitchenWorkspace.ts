// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace() {
  const workspace = useWorkspace()
  const kitchen = useKitchen()

  const kitchenId = computed(() =>
    workspace.myWorkspaces.value?.find(ref => ref.type === 'kitchen')?.id,
  )

  const kitchenDetail = kitchen.detail(kitchenId)

  return {
    ...workspace,
    kitchenId,
    kitchenDetail,
    provision: kitchen.provision,
    error: computed(() => workspace.error.value ?? kitchenDetail.error.value),

    // Kitchen-specific capabilities
    menus: useKitchenMenu(kitchenId),
    items: useKitchenItem(kitchenId),
  }
}
