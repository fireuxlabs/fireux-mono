import type { MaybeRefOrGetter } from 'vue'

export function useAgency() {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()

  function detail(agencyId: MaybeRefOrGetter<string | undefined>) {
    const id = computed(() => toValue(agencyId))
    const path = computed(() => `/api/agency/${encodeURIComponent(id.value ?? '')}` as const)
    const { data, status, error, refresh } = useFetch(path, {
      $fetch: $firebaseFetch,
      key: () => `agency:detail:${uid.value ?? ''}:${path.value}`,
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

  return { detail }
}
