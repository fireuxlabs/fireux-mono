// packages/extensions/fireux-kitchens/app/Kitchen/composables/useKitchen.ts
import type { InternalApi } from 'nitropack/types'
import { useCollectionService } from '../records/Service/collectionServiceCapability'
import { kitchenItemCapability } from '../records/Item/kitchenItemCapability'

export type KitchenCreationInput = { name: string; description?: string }
export type KitchenChanges = InternalApi['/api/kitchen/:id/update']['patch']

export function useKitchen(): ReturnType<typeof useKitchenCollection>
export function useKitchen(selection: { id?: string }): ReturnType<typeof useKitchenDetail>
export function useKitchen(selection?: { id?: string }) {
  return selection ? useKitchenDetail(selection.id) : useKitchenCollection()
}

function useKitchenDetail(id?: string) {
  const { $firebaseFetch } = useNuxtApp()
  const session = useAuth()
  const uid = session?.accountId.value
  const path = `/api/kitchen/${encodeURIComponent(id ?? '')}` as const
  const read = useFetch(`${path}/detail`, {
    $fetch: $firebaseFetch,
    key: `${uid ?? ''}:${path}/detail`,
    server: false,
    serialize: false,
    enabled: () => Boolean(id && uid && uid === session?.accountId.value),
    watch: false,
    dedupe: 'defer',
  })
  return {
    ...read,
    capabilities: {
      items: kitchenItemCapability(id),
      collectionService: () => useCollectionService(id),
    },
  }
}

function useKitchenCollection() {
  const { $firebaseFetch } = useNuxtApp()
  const auth = useAuth()
  const accountId = computed(() => auth?.accountId.value)
  const path = '/api/kitchen/collection'
  const read = useFetch(path, {
    $fetch: $firebaseFetch,
    key: computed(() => `${accountId.value ?? ''}:${path}`),
    server: false,
    serialize: false,
    enabled: () => Boolean(accountId.value),
    dedupe: 'defer',
  })
  // Nuxt can carry the previous key's data while the next account read starts.
  const data = computed(() => accountId.value && read.status.value === 'success' ? read.data.value : undefined)

  return { ...read, data }
}

export function useKitchenServices(id?: string) {
  const { $firebaseFetch } = useNuxtApp()
  const session = useAuth()
  const uid = session?.accountId.value
  const path = `/api/kitchen/${encodeURIComponent(id ?? '')}/services` as const
  return useFetch(path, {
    $fetch: $firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(id && uid && uid === session?.accountId.value),
    watch: false,
    dedupe: 'defer',
  })
}
