// packages/extensions/fireux-kitchens/app/Kitchen/kitchenCommand.ts
export function useKitchenCommand() {
  const { $firebaseFetch } = useNuxtApp()
  const session = useAuth()
  const uid = session?.accountId.value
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
    if (!user || user.uid !== uid || request) return

    request = new AbortController()
    const { signal } = request
    pending.value = true
    try {
      return await execute($firebaseFetch, signal)
    } catch (error) {
      if (!signal.aborted) throw error
    } finally {
      request = undefined
      pending.value = false
    }
  }

  return { run, pending, cancel }
}
