// packages/extensions/fireux-kitchens/app/Kitchen/composables/useKitchen.ts
import type { InternalApi } from 'nitropack/types'
import { useKitchenCommand } from '../kitchenCommand'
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
  const { run, pending: updating, cancel: cancelUpdate } = useKitchenCommand()

  async function update(changes: KitchenChanges) {
    if (!id || !read.data.value?.editingAvailable) return false

    return await run(async (fetch, signal) => {
      const saved = await fetch(`${path}/update`, {
        method: 'PATCH', body: changes, retry: 0, signal,
      })
      if (signal.aborted || !read.data.value) return false
      const kitchen = { ...read.data.value, ...saved }
      read.clear()
      read.data.value = kitchen
      read.status.value = 'success'
      return true
    }) ?? false
  }

  return {
    ...read, update, updating, cancelUpdate,
    capabilities: {
      items: kitchenItemCapability(id, read.data),
      collectionService: () => useCollectionService(id),
    },
  }
}

function useKitchenCollection() {
  const { $firebaseFetch } = useNuxtApp()
  const session = useAuth()
  const uid = session?.accountId.value
  const path = '/api/kitchen/collection'
  const read = useFetch(path, {
    $fetch: $firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(uid && uid === session?.accountId.value),
    watch: false,
    dedupe: 'defer',
  })
  const { run, pending: creating, cancel: cancelCreation } = useKitchenCommand()

  function create(input: KitchenCreationInput) {
    const body = { name: input.name.trim(), description: input.description?.trim() }
    return run(async (fetch, signal) => {
      const kitchen = await fetch('/api/kitchen/create', {
        method: 'POST', body, retry: 0, signal,
      })
      if (signal.aborted) return

      const kitchens = read.data.value
      if (kitchens) {
        read.clear()
        read.data.value = [...kitchens.filter(({ id }) => id !== kitchen.id), kitchen]
        read.status.value = 'success'
      } else {
        await read.refresh({ dedupe: 'cancel', signal })
      }
      return signal.aborted ? undefined : kitchen
    })
  }

  return { ...read, create, creating, cancelCreation }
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
