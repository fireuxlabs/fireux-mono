// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace() {
  const workspace = useWorkspace()
  const kitchenId = computed(() => {
    const membership = workspace.appUser.detail.data.value
    if (membership?.primaryWorkspace?.type === 'kitchen') return membership.primaryWorkspace.id
    return membership?.myWorkspaces.find(reference => reference.type === 'kitchen')?.id
  })

  return {
    ...workspace,
    kitchenId,
    detail: () => useKitchen(kitchenId).detail,
  }
}
