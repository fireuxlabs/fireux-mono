// packages/core/fireux-core/entities/AppUser/composables/useAppUser.ts
export function useAppUser() {
  const appId = useRuntimeConfig().public.fireux?.appId
  const $firebaseFetch = useNuxtApp().$firebaseFetch as typeof $fetch | undefined
  const session = useAuth()
  const account = computed(() => session?.ready.value ? session.user.value : null)
  const accountId = computed(() => account.value?.uid)
  const read = useAuthRead('/api/app-user/detail')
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

  watch(account, cancelJoin, { flush: 'sync' })
  onScopeDispose(cancelJoin)

  async function join() {
    const user = account.value
    if (!user || joining.value) return

    request = new AbortController()
    const { signal } = request
    joining.value = true

    try {
      const headers = $firebaseFetch ? undefined : { Authorization: `Bearer ${await user.getIdToken()}` }
      if (signal.aborted) return

      const membership = await ($firebaseFetch ?? $fetch)('/api/app-user/create', {
        method: 'POST',
        headers,
        retry: 0,
        signal,
      })
      if (signal.aborted) return
      if (membership.appId !== appId) throw new Error('Unexpected App membership identity')

      read.clear()
      read.data.value = membership
      read.status.value = 'success'
    } catch (error) {
      if (!signal.aborted) throw error
    } finally {
      request = undefined
      joining.value = false
    }
  }

  return { data: read.data, error: read.error, accountId, missing, canJoin, join, joining, cancelJoin }
}
