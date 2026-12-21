// packages/extensions/fireux-portfolios/entities/Portfolio/composables/usePortfolio.ts
import type { MaybeRefOrGetter } from 'vue'

export function usePortfolio(source: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const id = toRef(source)
  const path = computed(() => `/api/portfolio/${encodeURIComponent(id.value ?? '')}` as const)

  const { data, status, error, refresh } = useFirebaseFetch(path, {
    key: () => `portfolio:detail:${user.value?.uid ?? ''}:${path.value}`,
    enabled: () => !!user.value && !!id.value && id.value !== '.' && id.value !== '..',
  })

  const portfolio = computed(() =>
    user.value && status.value === 'success' && data.value?.id === id.value ? data.value : undefined,
  )

  return { portfolio, status, error, refresh }
}
