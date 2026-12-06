// packages/extensions/fireux-kitchens/app/Kitchen/kitchenCommand.ts
export function useKitchenCommand() {
  const { $firebaseFetch } = useNuxtApp()
  const session = useAuth()
  const account = computed(() => session?.ready.value ? session.user.value : null)
  const pending = ref(false)
  let request: AbortController | undefined

  function cancel() {
    request?.abort()
  }

  watch(account, cancel, { flush: 'sync' })
  onScopeDispose(cancel)

  async function run<Result>(execute: (fetch: typeof $fetch, signal: AbortSignal) => Promise<Result>) {
    const user = account.value
    if (!user || request) return

    request = new AbortController()
    const { signal } = request
    pending.value = true
    try {
      const fetch = $firebaseFetch ?? $fetch.create({
        headers: { Authorization: `Bearer ${await user.getIdToken()}` },
        retry: 0,
      })
      if (!signal.aborted) return await execute(fetch, signal)
    } catch (error) {
      if (!signal.aborted) throw error
    } finally {
      request = undefined
      pending.value = false
    }
  }

  return { run, pending, cancel }
}
