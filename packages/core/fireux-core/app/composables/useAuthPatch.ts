// packages/core/fireux-core/app/composables/useAuthPatch.ts
export function useAuthPatch() {
  const session = useAuth()
  const nuxtApp = useNuxtApp()
  const account = computed(() => session?.ready.value ? session.user.value : null)
  let request: AbortController | undefined

  watch(account, () => request?.abort(), { flush: 'sync' })
  onScopeDispose(() => request?.abort())

  return async function patch(
    endpoint: `/api/${string}`,
    body: Record<string, unknown>,
    refresh?: (signal: AbortSignal) => Promise<void>,
  ) {
    const user = account.value
    if (!user || request) return

    request = new AbortController()
    const { signal } = request
    try {
      const token = await user.getIdToken()
      if (signal.aborted) return

      await $fetch(endpoint, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
        body,
        retry: 0,
        signal,
      })
      if (signal.aborted) return
      if (refresh) await nuxtApp.runWithContext(() => refresh(signal))
    } catch (error) {
      if (!signal.aborted) throw error
    } finally {
      request = undefined
    }
  }
}
