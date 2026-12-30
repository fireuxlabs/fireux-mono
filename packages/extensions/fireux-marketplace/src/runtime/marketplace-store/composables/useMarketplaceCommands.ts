// packages/extensions/fireux-marketplace/src/runtime/marketplace-store/composables/useMarketplaceCommands.ts
import { onScopeDispose, ref, watch, type WatchSource } from 'vue'
import type {
  MarketplaceStoreCreateIntent,
  MarketplaceStoreModerationIntent,
  MarketplaceStorePatchIntent,
} from '../models/marketplace-api.model'

export function useMarketplaceCommands(ownerSources: WatchSource[] = []) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const config = useRuntimeConfig()
  const route = useRoute()
  const scopeEpoch = ref(0)
  let scope = new AbortController()
  function captureIntent() {
    const signal = scope.signal
    return () => !signal.aborted
  }
  watch(
    [user, () => config.public.fireux?.appId, () => route.fullPath, ...ownerSources],
    () => {
      scope.abort()
      scope = new AbortController()
      scopeEpoch.value++
    },
    { flush: 'sync' }
  )
  onScopeDispose(() => scope.abort())

  async function request(
    path: `/api/${string}`,
    options: { method: 'POST' | 'PATCH'; body?: Record<string, unknown> },
    expected: { id?: string; slug?: string } = {}
  ) {
    if (!config.public.fireux?.appId || user.value?.isAnonymous !== false ||
        typeof $firebaseFetch !== 'function') {
      throw new Error('Sign in before continuing.')
    }
    const { signal } = scope
    signal.throwIfAborted()
    const result: unknown = await $firebaseFetch(path, {
      method: options.method,
      signal,
      body: options.body && JSON.parse(JSON.stringify(options.body)),
    })
    signal.throwIfAborted()
    const item = result && typeof result === 'object' && 'ok' in result && result.ok === true &&
      'item' in result ? result.item : undefined
    if (
      !item || typeof item !== 'object' || !('id' in item) || typeof item.id !== 'string' || !item.id ||
      (expected.id && item.id !== expected.id) ||
      (expected.slug && (!('slug' in item) || item.slug !== expected.slug))
    ) {
      throw new Error('Marketplace response did not match the requested record.')
    }
    return result
  }

  const createStore = async (body: MarketplaceStoreCreateIntent) =>
    request(
      '/api/marketplace/stores',
      {
        method: 'POST',
        body,
      },
      { slug: body.slug }
    )

  const patchStore = async (
    storeId: string,
    body: MarketplaceStorePatchIntent
  ) =>
    request(
      `/api/marketplace/stores/${encodeURIComponent(storeId)}`,
      {
        method: 'PATCH',
        body,
      },
      { id: storeId }
    )

  const submitStore = async (storeId: string) =>
    request(
      `/api/marketplace/stores/${encodeURIComponent(storeId)}/submit`,
      {
        method: 'POST',
      },
      { id: storeId }
    )

  const moderateStore = async (
    storeId: string,
    body: MarketplaceStoreModerationIntent
  ) =>
    request(
      `/api/admin/marketplace/stores/${encodeURIComponent(storeId)}/moderate`,
      {
        method: 'POST',
        body,
      },
      { id: storeId }
    )

  return {
    createStore,
    patchStore,
    submitStore,
    moderateStore,
    captureIntent,
    scopeEpoch,
  }
}
