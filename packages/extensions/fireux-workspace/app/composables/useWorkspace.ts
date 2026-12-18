// packages/extensions/fireux-workspace/app/composables/useWorkspace.ts
export function useWorkspace() {
  const auth = useAuth()
  const appId = useRuntimeConfig().public.fireux?.appId
  const { $firebaseFetch } = useNuxtApp()

  const { data, status, error, refresh } = useFetch('/api/workspace', {
    $fetch: $firebaseFetch,
    key: () => `workspace:${appId}:${auth.uid.value}`,
    server: false,
    serialize: false,
    enabled: () => !!auth.uid.value && !!appId,
    dedupe: 'defer',
  })

  const myWorkspaces = computed(() => {
    const current = data.value
    return auth.uid.value && status.value === 'success'
      && current?.uid === auth.uid.value && current?.appId === appId
      ? current.myWorkspaces
      : undefined
  })
  const missing = computed(() => {
    const body = error.value?.data as { data?: { code?: string } } | undefined
    return !!auth.uid.value && status.value === 'error' && error.value?.statusCode === 404
      && body?.data?.code === 'APP_MEMBERSHIP_NOT_FOUND'
  })

  return { auth, myWorkspaces, status, error, missing, refresh }
}
