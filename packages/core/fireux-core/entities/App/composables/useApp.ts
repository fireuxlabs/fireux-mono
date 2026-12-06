// packages/core/fireux-core/entities/App/composables/useApp.ts
import { onScopeDispose, ref, toValue, type MaybeRefOrGetter } from 'vue'

type AppSelection = { id: MaybeRefOrGetter<string> }
type AppCollection = { collection: true }

export function useApp(): ReturnType<typeof useConfiguredApp>
export function useApp(selection: AppSelection): ReturnType<typeof useSelectedApp>
export function useApp(selection: AppCollection): ReturnType<typeof useAppCollection>
export function useApp(selection?: AppSelection | AppCollection) {
  if (!selection) return useConfiguredApp()
  if ('id' in selection) return useSelectedApp(selection.id)
  return useAppCollection()
}

function useConfiguredApp() {
  return useFetch('/api/app/detail', {
    key: 'app-detail',
    retry: 0,
    onResponse: useDataSource('app-detail-source'),
  })
}

function useSelectedApp(id: AppSelection['id']) {
  return useAsyncData(() => `app-detail:${toValue(id)}`, (_, { signal }) => {
    const selected = toValue(id).trim()
    // Empty and dot segments can resolve to a different route during URL normalization.
    if (!selected || selected === '.' || selected === '..') {
      throw createError({ statusCode: 400, statusMessage: 'Invalid selected App ID' })
    }
    return $fetch(`/api/app/${encodeURIComponent(selected)}/detail` as const, { retry: 0, signal })
  })
}

function useAppCollection() {
  const read = useFetch('/api/app/collection', {
    key: 'app-collection',
    retry: 0,
    onResponse: useDataSource('app-collection-source'),
  })
  const loadingMore = ref(false)
  const pageError = ref(false)
  let request: AbortController | undefined
  onScopeDispose(() => request?.abort())

  async function loadMore() {
    const current = read.data.value
    if (!current?.nextCursor || read.status.value !== 'success' || loadingMore.value) return

    request = new AbortController()
    const { signal } = request
    loadingMore.value = true
    pageError.value = false
    try {
      const next = await $fetch('/api/app/collection', {
        query: { cursor: current.nextCursor },
        retry: 0,
        signal,
      })
      if (!signal.aborted && read.data.value === current && read.status.value === 'success') {
        read.data.value = { items: [...current.items, ...next.items], nextCursor: next.nextCursor }
      }
    } catch {
      if (!signal.aborted && read.data.value === current) pageError.value = true
    } finally {
      request = undefined
      loadingMore.value = false
    }
  }

  return { read, loadMore, loadingMore, pageError }
}
