// projects/misebox/interlaken-essen/app/composables/usePersonalMarketplace.ts
import { useMarketplaceCommands } from 'fireux-marketplace/runtime/marketplace-store/composables/useMarketplaceCommands'
import { useMarketplaceClient } from 'fireux-marketplace/runtime/marketplace-store/composables/useMarketplaceClient'

import type {
  MarketplaceAccountResponse,
  MarketplaceAccountSettingsInput,
} from '@/content/marketplace-profile'
import { useInterlakenCopy } from '@/composables/useInterlakenCopy'
import { computed, ref, watch } from 'vue'
import type {
  MarketplaceStoreState,
} from 'fireux-marketplace/runtime/marketplace-store/models/marketplace.model'

type PersonalSurface = 'buyer' | 'seller'
type SettingsState = 'idle' | 'loading' | 'saving' | 'saved' | 'error'
type SettingsMessageKey =
  | 'account_settings_load_error'
  | 'account_settings_saved'
  | 'account_settings_save_error'

export function usePersonalMarketplace() {
  const { copy } = useInterlakenCopy()
  const marketplace = useMarketplaceCommands()

  const { auth, user: authUser } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const authPhase = computed(() => {
    if (auth && authUser.value === undefined) return 'loading'
    return authUser.value?.isAnonymous === false ? 'signed-in' : 'guest'
  })
  const registered = computed(() => authPhase.value === 'signed-in')

  const activeSurface = ref<PersonalSurface>('buyer')
  const deliveryAddress = ref('')
  const settingsState = ref<SettingsState>('idle')
  const settingsMessageKey = ref<SettingsMessageKey | null>(null)
  const profileEditorOpen = ref(false)
  let storedDeliveryAddress = ''

  const account = useFirebaseFetch<MarketplaceAccountResponse>('/api/marketplace/account', {
    key: computed(() => `market-account:${authUser.value?.uid || ''}`),
    enabled: registered,
  })
  const accountProfile = computed(() => account.data.value?.profile ?? null)
  const client = useMarketplaceClient(useFirebaseFetch)
  const stores = client.managedStores()
  const managedStores = computed(() => stores.data.value?.items ?? [])
  const sellerEnabled = computed(() => managedStores.value.length > 0)

  const surfaceTabsLabel = computed(() =>
    copy('account_surface_tabs_label', {
      buy: copy('buy'),
      sell: copy('sell'),
    })
  )

  const profileName = computed(() =>
    String(authUser.value?.displayName || '').trim()
  )

  const profileDisplayName = computed(
    () => profileName.value || copy('account_profile_fallback_name')
  )

  const profileInitials = computed(() => {
    const parts = profileDisplayName.value.split(/\s+/).filter(Boolean)
    if (!parts.length) return ''
    if (parts.length === 1) return parts[0]?.slice(0, 2).toUpperCase() || ''
    return `${parts[0]?.[0] ?? ''}${parts[1]?.[0] ?? ''}`.toUpperCase()
  })

  const profileAvatarSrc = computed(() => authUser.value?.photoURL ?? '')

  watch(
    [authUser, registered],
    () => {
      profileEditorOpen.value = false
      activeSurface.value = 'buyer'
      deliveryAddress.value = ''
      storedDeliveryAddress = ''
      settingsState.value = registered.value ? 'loading' : 'idle'
      settingsMessageKey.value = null
    },
    { immediate: true, flush: 'sync' }
  )

  watch(
    [account.data, account.pending, account.error, stores.error],
    () => {
      if (!registered.value || settingsState.value === 'saving') return
      if (account.error.value || stores.error.value) {
        settingsState.value = 'error'
        settingsMessageKey.value = 'account_settings_load_error'
        return
      }
      const value = account.data.value
      if (!value) {
        if (account.pending.value) settingsState.value = 'loading'
        return
      }
      const address = value.settings.delivery_address
      if (
        deliveryAddress.value === storedDeliveryAddress ||
        settingsState.value === 'loading'
      )
        deliveryAddress.value = address
      storedDeliveryAddress = address
      if (
        settingsState.value === 'loading' ||
        settingsState.value === 'error'
      ) {
        settingsState.value = 'idle'
        settingsMessageKey.value = null
      }
    },
    { immediate: true }
  )

  function storeStateLabel(state: MarketplaceStoreState) {
    return copy(
      `market_store_${state}` as
        | 'market_store_draft'
        | 'market_store_pending_review'
        | 'market_store_published'
        | 'market_store_paused'
    )
  }

  async function saveSettings() {
    if (!registered.value || !$firebaseFetch || settingsState.value === 'saving') return

    const isCurrent = marketplace.captureIntent()
    settingsState.value = 'saving'
    settingsMessageKey.value = null
    const body: MarketplaceAccountSettingsInput = {
      delivery_address: deliveryAddress.value.trim(),
    }

    try {
      const response: unknown = await $firebaseFetch('/api/marketplace/account', {
        method: 'PATCH',
        body,
      })
      if (!isCurrent()) return
      if (!response || typeof response !== 'object' || !('ok' in response) || response.ok !== true ||
          !('settings' in response) || !response.settings || typeof response.settings !== 'object' ||
          !('delivery_address' in response.settings) || typeof response.settings.delivery_address !== 'string') {
        throw new Error('Invalid marketplace settings response.')
      }
      const settings = { delivery_address: response.settings.delivery_address }
      storedDeliveryAddress = settings.delivery_address
      if (account.data.value) account.data.value = { ...account.data.value, settings }
      deliveryAddress.value = settings.delivery_address
      settingsState.value = 'saved'
      settingsMessageKey.value = 'account_settings_saved'
    } catch {
      if (!isCurrent()) return
      settingsState.value = 'error'
      settingsMessageKey.value = 'account_settings_save_error'
    }
  }

  return {
    accountProfile,
    refreshAccount: account.refresh,
    accountPending: account.pending,
    accountError: account.error,
    profileEditorOpen,
    activeSurface,
    authPhase,
    copy,
    deliveryAddress,
    managedStores,
    profileAvatarSrc,
    profileDisplayName,
    profileInitials,
    saveSettings,
    sellerEnabled,
    settingsMessageKey,
    settingsState,
    storeStateLabel,
    surfaceTabsLabel,
  }
}
