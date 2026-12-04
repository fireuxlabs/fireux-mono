// packages/extensions/fireux-kitchens/app/Kitchen/composables/useKitchen.ts
export function useKitchenId() {
  const route = useRoute()
  if (route.meta.kitchenFromRoute) {
    return typeof route.params.id === 'string' ? route.params.id : undefined
  }
  return useKitchenSelection().value?.id
}

export function useKitchen(id = useKitchenId()) {
  return useAuthRead(id ? `/api/kitchen/${encodeURIComponent(id)}/detail` : undefined)
}

export function useKitchenMenus() {
  const id = useKitchenId()
  return useAuthRead(id ? `/api/kitchen/${encodeURIComponent(id)}/menus` : undefined)
}

export function useKitchenServices() {
  const id = useKitchenId()
  return useAuthRead(id ? `/api/kitchen/${encodeURIComponent(id)}/services` : undefined)
}
