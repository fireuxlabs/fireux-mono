// packages/extensions/fireux-kitchens/app/Kitchen/records/Service/collectionServiceCapability.ts
import type { CollectionSettings } from '../../../../shared/Kitchen/records/Service/collection'
import { useKitchenCommand } from '../../kitchenCommand'

export function useCollectionService(kitchenId?: string) {
  const services = kitchenId ? `/api/kitchen/${encodeURIComponent(kitchenId)}/services` as const : undefined
  const path = services ? `${services}/collection` as const : undefined
  const read = useAuthRead(path)
  const app = useNuxtApp()
  const { run, pending: saving } = useKitchenCommand()

  function save(settings: CollectionSettings) {
    if (!path || !read.data.value) return

    return run(async (token, signal) => {
      const saved = await $fetch(path, {
        method: 'PUT', headers: { Authorization: `Bearer ${token}` }, body: settings, retry: 0, signal,
      })
      if (signal.aborted || !read.data.value) return
      const data = { ...read.data.value, settings: saved }
      if (services) app.runWithContext(() => clearAuthRead(services))
      read.clear()
      read.data.value = data
      read.status.value = 'success'
      return true
    })
  }

  return { data: read.data, error: read.error, save, saving }
}
