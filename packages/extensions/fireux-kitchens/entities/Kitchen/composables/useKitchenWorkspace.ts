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
    const membership = workspace.appUser.detail.data.value
    return membership?.myWorkspaces.find(reference => reference.type === 'kitchen')?.id
  })

  const kitchen = useKitchen(kitchenId)
  const creationError = shallowRef<unknown>()
  const { $firebaseFetch } = useNuxtApp()
  let creation: AbortController | undefined

  function cancelCreation() {
    creation?.abort()
    creation = undefined
    creationError.value = undefined
  }

  if (import.meta.client) {
    watch(workspace.auth.uid, cancelCreation, { flush: 'sync' })
    onScopeDispose(cancelCreation)
    watch(workspace.appUser.detail.data, async (membership) => {
      if (!membership || membership.myWorkspaces.length || creation) return

      creationError.value = undefined
      const request = new AbortController()
      creation = request
      try {
        await $firebaseFetch('/api/kitchen/workspace', { method: 'POST', signal: request.signal })
        if (!request.signal.aborted) {
          await workspace.appUser.detail.refresh({ signal: request.signal })
        }
      } catch (cause) {
        if (!request.signal.aborted) creationError.value = cause
      } finally {
        if (creation === request) creation = undefined
      }
    }, { immediate: true })
  }

  const context = {
    ...workspace,
    kitchen,
    kitchenId,
    navigation,
    settings,
    error: computed(() => creationError.value ?? workspace.appUser.detail.error.value ?? kitchen.error.value),
  }
  provide(kitchenWorkspaceKey, context)
  return context
}

export function useKitchenWorkspace() {
  const workspace = inject(kitchenWorkspaceKey, null)
  if (!workspace) throw new Error('useKitchenWorkspace() requires an ancestor that calls provideKitchenWorkspace().')
  return workspace
}
