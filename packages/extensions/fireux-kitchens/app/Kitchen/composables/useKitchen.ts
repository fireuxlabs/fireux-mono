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
  const path = id ? `/api/kitchen/${encodeURIComponent(id)}` as const : undefined
  const read = useAuthRead(path ? `${path}/detail` : undefined)
  const { run, pending: updating, cancel: cancelUpdate } = useKitchenCommand()

  async function update(changes: KitchenChanges) {
    if (!path || !read.data.value?.editingAvailable) return false

    return await run(async (token, signal) => {
      const saved = await $fetch(`${path}/update`, {
        method: 'PATCH', headers: { Authorization: `Bearer ${token}` }, body: changes, retry: 0, signal,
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
  const read = useAuthRead('/api/kitchen/collection')
  const { run, pending: creating, cancel: cancelCreation } = useKitchenCommand()

  function create(input: KitchenCreationInput) {
    const body = { name: input.name.trim(), description: input.description?.trim() }
    return run(async (token, signal) => {
      const kitchen = await $fetch('/api/kitchen/create', {
        method: 'POST', headers: { Authorization: `Bearer ${token}` }, body, retry: 0, signal,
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
  return useAuthRead(id ? `/api/kitchen/${encodeURIComponent(id)}/services` : undefined)
}
