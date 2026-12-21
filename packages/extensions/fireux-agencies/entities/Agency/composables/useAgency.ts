// packages/extensions/fireux-agencies/entities/Agency/composables/useAgency.ts
import type { MaybeRefOrGetter } from 'vue'

export function useAgency(source: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const id = toRef(source)
  const path = computed(() => `/api/agency/${encodeURIComponent(id.value ?? '')}` as const)

  const { data, status, error, refresh } = useFirebaseFetch(path, {
    key: () => `agency:detail:${user.value?.uid ?? ''}:${path.value}`,
    enabled: () => !!user.value && !!id.value && id.value !== '.' && id.value !== '..',
  })

  const agency = computed(() =>
    user.value && status.value === 'success' && data.value?.id === id.value ? data.value : undefined,
  )

  return { agency, status, error, refresh }
}
