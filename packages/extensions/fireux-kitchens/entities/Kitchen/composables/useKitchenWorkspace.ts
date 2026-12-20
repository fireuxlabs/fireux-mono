// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace(mode?: 'enter') {
  const workspace = useWorkspace('kitchen', mode)
  const kitchenId = workspace.entityId
  const kitchenDetail = useKitchen().detail(kitchenId)

  const menus = useKitchenMenu(kitchenId)
  const items = useKitchenItem(kitchenId)

  const kitchen = computed(() => {
    const data = kitchenDetail.data.value

    return {
      ...data,
      menus: { ...data?.menus, ...menus },
      items,
    }
  })

  return {
    workspace,
    kitchenId,
    kitchenDetail,
    kitchen,
    error: computed(() => workspace.error.value ?? kitchenDetail.error.value),
  }
}
