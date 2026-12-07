// packages/core/fireux-core/entities/AppUser/composables/useAppUser.ts
export function useAppUser() {
  const appId = useRuntimeConfig().public.fireux?.appId
  const { $firebaseFetch } = useNuxtApp()
  const session = useAuth()
  const accountId = computed(() => session?.accountId.value)
  const uid = accountId.value
  const path = '/api/app-user/detail'
  const read = useFetch(path, {
    $fetch: $firebaseFetch,
    key: `${uid ?? ''}:${path}`,
    server: false,
    serialize: false,
    enabled: () => Boolean(uid && uid === accountId.value),
    watch: false,
    dedupe: 'defer',
  })
  const errorDetails = computed(() =>
    (read.error.value?.data as { data?: { code?: string; creationAvailable?: boolean } } | undefined)?.data
  )
  const missing = computed(() =>
    read.error.value?.statusCode === 404 && errorDetails.value?.code === 'APP_MEMBERSHIP_NOT_FOUND'
  )
  const canJoin = computed(() => missing.value && errorDetails.value?.creationAvailable === true)

  const joining = ref(false)
  let request: AbortController | undefined

  function cancelJoin() {
    request?.abort()
  }

  onScopeDispose(cancelJoin)

  async function join() {
    if (!uid || uid !== accountId.value || joining.value) return

    request = new AbortController()
    const { signal } = request
    joining.value = true

    try {
      const membership = await $firebaseFetch('/api/app-user/create', {
        method: 'POST',
        retry: 0,
        signal,
      })
      if (signal.aborted || uid !== accountId.value) return
      if (membership.appId !== appId) throw new Error('Unexpected App membership identity')

      read.clear()
      read.data.value = membership
      read.status.value = 'success'
    } catch (error) {
      if (!signal.aborted && uid === accountId.value) throw error
    } finally {
      request = undefined
      joining.value = false
    }
  }

  return { data: read.data, error: read.error, accountId, missing, canJoin, join, joining, cancelJoin }
}
