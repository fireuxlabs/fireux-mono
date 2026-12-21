// packages/extensions/fireux-properties/entities/Property/composables/useProperty.ts
import type { MaybeRefOrGetter } from 'vue'

export function useProperty(source: MaybeRefOrGetter<string | undefined>) {
  const { user } = useAuth()
  const id = toRef(source)
  const path = computed(() => `/api/property/${encodeURIComponent(id.value ?? '')}` as const)

  const { data, status, error, refresh } = useFirebaseFetch(path, {
    key: () => `property:detail:${user.value?.uid ?? ''}:${path.value}`,
    enabled: () => !!user.value && !!id.value && id.value !== '.' && id.value !== '..',
  })

  const property = computed(() =>
    user.value && status.value === 'success' && data.value?.id === id.value ? data.value : undefined,
  )

  return { property, status, error, refresh }
}
