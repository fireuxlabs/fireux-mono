// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace() {
  const workspace = useWorkspace()
  const { appUserDetail } = workspace
  const kitchenId = computed(() =>
    appUserDetail.data.value?.myWorkspaces.find(ref => ref.type === 'kitchen')?.id,
  )
  const kitchen = useKitchen()
  const kitchenDetail = kitchen.detail(kitchenId)

  return {
    ...workspace,
    kitchenId,
    kitchenDetail,
    provision: kitchen.provision,
    scopeKey: computed(() => import.meta.client && kitchenId.value && workspace.auth.uid.value
      ? JSON.stringify([workspace.auth.uid.value, kitchenId.value])
      : undefined),
    error: computed(() => appUserDetail.error.value ?? kitchenDetail.error.value),
  }
}
