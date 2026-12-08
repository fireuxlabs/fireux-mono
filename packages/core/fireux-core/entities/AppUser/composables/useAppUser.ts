// packages/core/fireux-core/entities/AppUser/composables/useAppUser.ts
export function useAppUser() {
  const detail = useAppUserDetail()

  return { detail }
}

function useAppUserDetail() {
  const { uid } = useAuth()
  const appId = useRuntimeConfig().public.fireux?.appId
  const { $firebaseFetch } = useNuxtApp()

  const { data, status, error } = useFetch('/api/app-user/detail', {
    $fetch: $firebaseFetch,
    key: () => `app-user:detail:${appId ?? ''}:${uid.value ?? ''}`,
    server: false,
    serialize: false,
    enabled: () => !!uid.value && !!appId,
    dedupe: 'defer',
  })

  return {
    data: computed(() => {
      const current = data.value
      return status.value === 'success' && current?.uid === uid.value && current?.appId === appId
        ? current
        : undefined
    }),
    status,
    error,
  }
}
