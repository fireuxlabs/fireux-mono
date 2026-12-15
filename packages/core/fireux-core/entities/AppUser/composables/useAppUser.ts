// packages/core/fireux-core/entities/AppUser/composables/useAppUser.ts
export function useAppUser() {
  const { uid } = useAuth()
  const appId = useRuntimeConfig().public.fireux?.appId
  const { $firebaseFetch } = useNuxtApp()

  const key = computed(() => `app-user:detail:${appId ?? ''}:${uid.value ?? ''}`)

  function detail() {
    const { data, status, error, refresh } = useAsyncData(key, async (_app, { signal }) => {
      const account = uid.value
      try {
        return await $firebaseFetch('/api/app-user', { signal })
      } catch (cause) {
        const failure = cause as { statusCode?: number; data?: { data?: { code?: string } } } | undefined
        if (failure?.statusCode !== 404 || failure.data?.data?.code !== 'APP_MEMBERSHIP_NOT_FOUND') {
          throw cause
        }

        signal.throwIfAborted()
        if (!account || uid.value !== account) throw new DOMException('Account changed', 'AbortError')
        return $firebaseFetch('/api/app-user', { method: 'POST', signal })
      }
    }, {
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
      refresh,
    }
  }

  return { detail }
}
