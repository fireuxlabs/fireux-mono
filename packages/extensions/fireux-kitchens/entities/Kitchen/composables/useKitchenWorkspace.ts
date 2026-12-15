// packages/extensions/fireux-kitchens/entities/Kitchen/composables/useKitchenWorkspace.ts
import type { InjectionKey } from 'vue'

const kitchenWorkspaceKey: InjectionKey<ReturnType<typeof provideKitchenWorkspace>> = Symbol('kitchenWorkspace')

const settings = [
  { label: 'Settings', icon: 'i-lucide-settings', to: '/workspace/settings' },
]

export function provideKitchenWorkspace(workspace: ReturnType<typeof provideWorkspace>) {
  const route = useRoute()
  const navigation = computed(() => [
    { label: 'Identity & Brand', icon: 'i-lucide-badge', to: '/workspace/identity' },
    { label: 'Team', icon: 'i-lucide-users', to: '/workspace/team' },
    {
      label: 'Menus',
      icon: 'i-lucide-book-open',
      to: '/workspace/menus',
      active: route.path === '/workspace/menus' || route.path.startsWith('/workspace/menus/'),
      defaultOpen: true,
      children: [{
        label: 'Items',
        icon: 'i-lucide-list',
        to: '/workspace/items',
        active: route.path === '/workspace/items' || route.path.startsWith('/workspace/items/'),
      }],
    },
    { label: 'Bookings', icon: 'i-lucide-calendar-days', to: '/workspace/bookings' },
    { label: 'Prep', icon: 'i-lucide-chef-hat', to: '/workspace/prep-and-production' },
    { label: 'Purchasing', icon: 'i-lucide-package', to: '/workspace/stock-and-purchasing' },
    { label: 'Food Safety', icon: 'i-lucide-shield-check', to: '/workspace/food-safety' },
    { label: 'Equipment', icon: 'i-lucide-wrench', to: '/workspace/equipment' },
    { label: 'Finance', icon: 'i-lucide-wallet', to: '/workspace/finance' },
    { label: 'Reports', icon: 'i-lucide-chart-no-axes-column', to: '/workspace/reports' },
  ])

  const kitchenId = computed(() => {
    const membership = workspace.appUserDetail.data.value
    return membership?.myWorkspaces.find(reference => reference.type === 'kitchen')?.id
  })

  const kitchen = useKitchen()
  const kitchenDetail = kitchen.detail(kitchenId)
  const provisioningError = shallowRef<unknown>()
  const { appUserDetail } = workspace

  if (import.meta.client) {
    watch(appUserDetail.data, async (member, _, onCleanup) => {
      provisioningError.value = undefined
      if (!member || member.myWorkspaces.length) return

      const request = new AbortController()
      onCleanup(() => request.abort())
      try {
        await kitchen.provision(request.signal)
        if (!request.signal.aborted) await appUserDetail.refresh()
      } catch (cause) {
        if (!request.signal.aborted) provisioningError.value = cause
      }
    }, { immediate: true })
  }

  const context = {
    ...workspace,
    kitchenDetail,
    kitchenId,
    navigation,
    settings,
    error: computed(() => provisioningError.value ?? appUserDetail.error.value ?? kitchenDetail.error.value),
  }
  provide(kitchenWorkspaceKey, context)
  return context
}

export function useKitchenWorkspace() {
  const workspace = inject(kitchenWorkspaceKey, null)
  if (!workspace) throw new Error('useKitchenWorkspace() requires an ancestor that calls provideKitchenWorkspace().')
  return workspace
}
