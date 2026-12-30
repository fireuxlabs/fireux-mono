// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
export function useKitchenWorkspace() {
  const { entityId } = useWorkspace()
  const { read, create, update } = useKitchen()
  const { data, status, refresh } = read(entityId)
  const kitchen = computed(() => status.value === 'success' && data.value?.id === entityId.value
    ? data.value
    : undefined)

  return { kitchen, status, refresh, create, update }
}

export function useWorkspaceIdentity() {
  const { kitchen } = useKitchenWorkspace()

  return computed(() => kitchen.value && {
    name: kitchen.value.name,
    avatar: { icon: 'i-lucide-chef-hat' },
  })
}
