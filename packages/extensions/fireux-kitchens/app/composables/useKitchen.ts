// packages/extensions/fireux-kitchens/app/composables/useKitchen.ts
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
