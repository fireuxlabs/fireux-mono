// packages/extensions/fireux-kitchens/app/Order/composables/useOrder.ts
export function useOrder({ kitchenId }: { kitchenId?: string }) {
  const path = kitchenId ? `/api/kitchen/${encodeURIComponent(kitchenId)}/orders` as const : undefined
  return useAuthRead(path)
}
