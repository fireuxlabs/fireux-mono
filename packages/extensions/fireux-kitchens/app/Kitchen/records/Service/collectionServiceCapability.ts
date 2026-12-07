// packages/extensions/fireux-kitchens/app/Kitchen/records/Service/collectionServiceCapability.ts
import type { CollectionSettings } from '../../../../shared/Kitchen/records/Service/collection'
import { useKitchenCommand } from '../../kitchenCommand'

export function useCollectionService(kitchenId?: string) {
  const app = useNuxtApp()
  const session = useAuth()
  const uid = session?.accountId.value
  const services = `/api/kitchen/${encodeURIComponent(kitchenId ?? '')}/services` as const
  const path = `${services}/collection` as const
  const read = useFetch(path, {
    $fetch: app.$firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(kitchenId && uid && uid === session?.accountId.value),
    watch: false,
    dedupe: 'defer',
  })
  const { run, pending: saving } = useKitchenCommand()

  function save(settings: CollectionSettings) {
    if (!kitchenId || !read.data.value) return

    return run(async (fetch, signal) => {
      const saved = await fetch(path, {
        method: 'PUT', body: settings, retry: 0, signal,
      })
      if (signal.aborted || !read.data.value) return
      const data = { ...read.data.value, settings: saved }
      app.runWithContext(() => clearNuxtData(`${uid ?? ''}:${services}`))
      read.clear()
      read.data.value = data
      read.status.value = 'success'
      return true
    })
  }

  return { data: read.data, error: read.error, save, saving }
}
