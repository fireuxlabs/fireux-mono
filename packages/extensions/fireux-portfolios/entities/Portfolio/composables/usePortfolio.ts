// packages/extensions/fireux-portfolios/entities/Portfolio/composables/usePortfolio.ts
import type { MaybeRefOrGetter } from 'vue'

export function usePortfolio() {
  function collection() {
    return useFetch('/api/portfolio', { key: 'portfolio:collection', credentials: 'omit', retry: 0 })
  }

  function detail(source: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(source))
    const url = () => `/api/portfolio/${encodeURIComponent(id.value ?? '')}` as const
    return useFetch(url, {
      key: () => `portfolio:detail:${url()}`,
      enabled: () => isFirestoreDocumentId(id.value),
      credentials: 'omit',
      retry: 0,
    })
  }

  function read(): ReturnType<typeof collection>
  function read(id: MaybeRefOrGetter<string | undefined>): ReturnType<typeof detail>
  function read(...args: [] | [MaybeRefOrGetter<string | undefined>]) {
    return args.length ? detail(args[0]) : collection()
  }

  return { read }
}
