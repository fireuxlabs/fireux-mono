// packages/extensions/fireux-marketplace/src/runtime/marketplace-store/composables/useMarketplaceClient.ts
import type { useFetch } from 'nuxt/app'
import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import type {
  ManagedMarketplaceStoreResponse,
  ManagedMarketplaceStoresResponse,
  MarketplaceAdminStoresResponse,
  MarketplaceOrdersResponse,
  MarketplaceStoreDetailResponse,
  MarketplaceStoreDirectoryPage,
} from '../models/marketplace-api.model.ts'

export function useMarketplaceClient(useFirebaseFetch: typeof useFetch) {
  const { user } = useAuth()
  const enabled = computed(() => user.value?.isAnonymous === false)
  const directoryStores = () =>
    $fetch<MarketplaceStoreDirectoryPage>('/api/marketplace-stores')

  const storeDetail = (slug: string) =>
    $fetch<MarketplaceStoreDetailResponse>(
      `/api/marketplace-stores/${encodeURIComponent(slug)}`
    )

  const previewQuery = import.meta.dev ? '' : '?visibility=all'
  const previewStore = (slug: MaybeRefOrGetter<string>) =>
    useFirebaseFetch<MarketplaceStoreDetailResponse>(
      () => `/api/marketplace-stores/${encodeURIComponent(toValue(slug))}${previewQuery}`,
      { enabled: () => enabled.value && !!toValue(slug) }
    )

  const managedStores = () =>
    useFirebaseFetch<ManagedMarketplaceStoresResponse>('/api/marketplace/stores', { enabled })

  const managedStore = (storeId: MaybeRefOrGetter<string>) =>
    useFirebaseFetch<ManagedMarketplaceStoreResponse>(
      () => `/api/marketplace/stores/${encodeURIComponent(toValue(storeId))}`,
      { enabled: () => enabled.value && !!toValue(storeId) }
    )

  const orders = (view: 'buyer' | 'seller', storeId: MaybeRefOrGetter<string> = '') =>
    useFirebaseFetch<MarketplaceOrdersResponse>(
      () => {
        const query = new URLSearchParams({ view })
        const id = toValue(storeId)
        if (id) query.set('storeId', id)
        return `/api/marketplace/orders?${query}`
      },
      { enabled: () => enabled.value && (view === 'buyer' || !!toValue(storeId)) }
    )

  const adminStores = () =>
    useFirebaseFetch<MarketplaceAdminStoresResponse>('/api/admin/marketplace/stores', { enabled })

  return {
    directoryStores,
    storeDetail,
    previewStore,
    managedStores,
    managedStore,
    orders,
    adminStores,
  }
}
