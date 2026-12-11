// packages/core/fireux-core/entities/AppUser/composables/useAppUser.ts
export function useAppUser() {
  const { uid } = useAuth()
  const appId = useRuntimeConfig().public.fireux?.appId
  const { $firebaseFetch } = useNuxtApp()

  const { data, status, error, refresh } = useFetch('/api/app-user/detail', {
    $fetch: $firebaseFetch,
    key: () => `app-user:detail:${appId ?? ''}:${uid.value ?? ''}`,
    server: false,
    serialize: false,
    enabled: () => !!uid.value && !!appId,
    dedupe: 'defer',
  })

  const detailError = computed(() => uid.value ? error.value : undefined)
  const missingReason = computed(() =>
    (detailError.value?.data as { data?: { code?: string; creationAvailable?: boolean } } | undefined)?.data
  )
  const missing = computed(() => detailError.value?.statusCode === 404 && missingReason.value?.code === 'APP_MEMBERSHIP_NOT_FOUND')
  const canJoin = computed(() => missing.value && missingReason.value?.creationAvailable === true)
  const joining = ref(false)
  let request: AbortController | undefined

  function cancelPending() {
    request?.abort()
    request = undefined
    joining.value = false
  }

  watch(uid, cancelPending, { flush: 'sync' })
  onScopeDispose(cancelPending)

  async function join() {
    const account = uid.value
    if (!account || !canJoin.value || joining.value) return

    const operation = new AbortController()
    request = operation
    joining.value = true
    try {
      await $firebaseFetch('/api/app-user/create', {
        method: 'POST',
        signal: operation.signal,
      })
      if (!operation.signal.aborted && uid.value === account) {
        await refresh({ dedupe: 'cancel', signal: operation.signal })
      }
    } catch (cause) {
      if (!operation.signal.aborted && uid.value === account) throw cause
    } finally {
      if (request === operation) {
        request = undefined
        joining.value = false
      }
    }
  }

  return {
    join,
    joining,
    detail: {
      data: computed(() => {
        const current = data.value
        return uid.value && status.value === 'success' && current?.uid === uid.value && current?.appId === appId
          ? current
          : undefined
      }),
      status: computed(() => uid.value ? status.value : 'idle'),
      error: detailError,
      refresh,
      missing,
      canJoin,
    },
  }
}
