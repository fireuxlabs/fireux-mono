// projects/misebox/misebox-app/app/composables/useWorkspaceKitchenId.ts
export function useWorkspaceKitchenId(route = useRoute()) {
  if (!route.meta.kitchenFromRoute) return useKitchenSelection().value?.id
  return typeof route.params.id === 'string' ? route.params.id : undefined
}
