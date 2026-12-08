// packages/core/fireux-core/entities/User/composables/useUser.ts
export function useUser() {
  const detail = useUserDetail()

  return { detail }
}

function useUserDetail() {
  const { uid } = useAuth()
  const { $firebaseFetch } = useNuxtApp()

  const { data, status, error } = useFetch('/api/user/detail', {
    $fetch: $firebaseFetch,
    key: () => `user:detail:${uid.value ?? ''}`,
    server: false,
    serialize: false,
    enabled: () => !!uid.value,
    dedupe: 'defer',
  })

  return {
    data: computed(() => {
      const current = data.value
      return status.value === 'success' && current?.id === uid.value
        ? current
        : undefined
    }),
    status,
    error,
  }
}
