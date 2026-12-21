// packages/extensions/fireux-portfolios/entities/Portfolio/composables/usePortfolio.ts
import type { MaybeRefOrGetter } from 'vue'

export function usePortfolio(source: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const { $firebaseFetch } = useNuxtApp()
  const id = toRef(source)
  const path = computed(() => `/api/portfolio/${encodeURIComponent(id.value ?? '')}` as const)

  const { data, status, error, refresh } = useFetch(path, {
    $fetch: $firebaseFetch,
    key: () => `portfolio:detail:${user.value?.uid ?? ''}:${path.value}`,
    server: false,
    serialize: false,
    enabled: () => !!user.value && !!id.value && id.value !== '.' && id.value !== '..',
    dedupe: 'defer',
  })

  const portfolio = computed(() =>
    user.value && status.value === 'success' && data.value?.id === id.value ? data.value : undefined,
  )

  return { portfolio, status, error, refresh }
}
