import type { MaybeRefOrGetter } from 'vue'

export function usePortfolio() {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()

  function collection() {
    const { data, status, error, refresh } = useFetch('/api/portfolio', {
      $fetch: $firebaseFetch,
      key: () => `portfolio:collection:${uid.value ?? ''}`,
      server: false,
      serialize: false,
      enabled: () => !!uid.value,
      dedupe: 'defer',
    })

    return {
      data: computed(() => uid.value && status.value === 'success' ? data.value : undefined),
      status, error, refresh,
    }
  }

  function detail(portfolioId: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(portfolioId))
    const path = computed(() => `/api/portfolio/${encodeURIComponent(id.value ?? '')}` as const)
    const { data, status, error, refresh } = useFetch(path, {
      $fetch: $firebaseFetch,
      key: () => `portfolio:detail:${uid.value ?? ''}:${path.value}`,
      server: false,
      serialize: false,
      enabled: () => !!uid.value && !!id.value && id.value !== '.' && id.value !== '..',
      dedupe: 'defer',
    })

    return {
      data: computed(() => uid.value && status.value === 'success' && data.value?.id === id.value
        ? data.value : undefined),
      status, error, refresh,
    }
  }

  return { collection, detail }
}
