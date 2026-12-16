// packages/core/fireux-core/entities/AppUser/composables/useAppUser.ts
export function useAppUser() {
  const { uid } = useAuth()
  const appId = useRuntimeConfig().public.fireux?.appId
  const { $firebaseFetch } = useNuxtApp()

  const key = computed(() => `app-user:detail:${appId ?? ''}:${uid.value ?? ''}`)

  function detail() {
    const { data, status, error, refresh } = useAsyncData(key, (_app, { signal }) =>
      $firebaseFetch('/api/app-user', { signal }), {
      server: false,
      serialize: false,
      enabled: () => !!uid.value && !!appId,
      dedupe: 'defer',
    })

    return {
      data: computed(() => {
        const current = data.value
        return uid.value && status.value === 'success' && current?.uid === uid.value && current?.appId === appId
          ? current
          : undefined
      }),
      status: computed(() => uid.value ? status.value : 'idle'),
      error: computed(() => uid.value ? error.value : undefined),
      missing: computed(() => {
        const failure = error.value as { statusCode?: number, data?: { data?: { code?: string } } } | undefined
        return !!uid.value && status.value === 'error' && failure?.statusCode === 404 &&
          failure.data?.data?.code === 'APP_MEMBERSHIP_NOT_FOUND'
      }),
      refresh,
    }
  }

  function create(signal: AbortSignal) {
    return $firebaseFetch('/api/app-user', { method: 'POST', signal })
  }

  return { detail, create }
}
