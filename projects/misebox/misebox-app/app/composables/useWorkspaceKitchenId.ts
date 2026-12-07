// projects/misebox/misebox-app/app/composables/useWorkspaceKitchenId.ts
export function useWorkspaceKitchenId(route = useRoute()) {
  if (!route.meta.kitchenFromRoute) return useKitchenSelection().value?.id
  return typeof route.params.id === 'string' ? route.params.id : undefined
}

const kitchenWorkspace = {
  useSelection() {
    const session = useAuth()
    if (session) syncKitchenSelection(session)

    const route = useRouter().currentRoute
    const selection = useKitchenSelection()
    return computed(() => {
      if (route.value.path === '/') return
      if (route.value.meta.kitchenFromRoute) return useWorkspaceKitchenId(route.value)
      const saved = selection.value
      if (saved && saved.uid === session?.accountId.value) return saved.id
    })
  },

  useWorkspace(id?: string) {
    const route = useRouter().currentRoute
    const requiresEntity = computed(() => route.value.path !== '/')
    const direct = computed(() => route.value.meta.kitchenFromRoute === true)
    const selection = useKitchenSelection()
    const session = useAuth()
    const uid = session?.accountId.value
    const { kitchen: { data: entity, error, pending } } = useKitchenWorkspace(id)
    const kitchens = id && !direct.value ? useKitchen() : undefined
    const choices = computed(() => {
      const selected = selection.value
      if (direct.value) return
      if (!selected || selected.id !== id || selected.uid !== uid) return []
      return (kitchens?.data.value ?? [])
        .filter(kitchen => kitchen.id !== id)
        .map(({ id, name }) => ({
          label: name,
          onSelect: () => {
            if (uid && session?.accountId.value === uid && selection.value === selected) {
              selection.value = { id, uid }
            }
          },
        }))
    })

    const navigation = computed(() => {
      const base = direct.value && entity.value
        ? `/kitchens/${encodeURIComponent(entity.value.id)}`
        : '/workspace'
      return getWorkspaceNavigation(route.value.path, base, entity.value)
    })

    return {
      entity, error, pending, navigation, requiresEntity, label: 'Kitchen', choices,
      emptyTitle: 'Choose a Kitchen',
      emptyActions: [{ label: 'Your Kitchens', to: '/kitchens' }],
    }
  },
}

export const kitchenWorkspaceProps = { context: kitchenWorkspace, persistent: false }
