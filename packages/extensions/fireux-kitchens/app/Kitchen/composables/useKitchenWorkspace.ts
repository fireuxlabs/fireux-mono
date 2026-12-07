// packages/extensions/fireux-kitchens/app/Kitchen/composables/useKitchenWorkspace.ts
const kitchenWorkspaceKey: InjectionKey<ReturnType<typeof createKitchenWorkspace>> = Symbol('kitchen-workspace')

export function useKitchenWorkspace() {
  return inject(kitchenWorkspaceKey, createKitchenWorkspace, true)
}

export function provideKitchenWorkspace() {
  const workspace = createKitchenWorkspace()
  provide(kitchenWorkspaceKey, workspace)
  return workspace
}

function createKitchenWorkspace() {
  const kitchen = useKitchen()
  const workspace = useWorkspace(() => kitchen.data.value)

  return {
    ...workspace,
    kitchen,
  }
}
