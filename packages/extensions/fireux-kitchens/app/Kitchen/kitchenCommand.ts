// packages/extensions/fireux-kitchens/app/Kitchen/kitchenCommand.ts
export function useKitchenCommand() {
  const session = useAuth()
  const account = computed(() => session?.ready.value ? session.user.value : null)
  const pending = ref(false)
  let request: AbortController | undefined

  function cancel() {
    request?.abort()
  }

  watch(account, cancel, { flush: 'sync' })
  onScopeDispose(cancel)

  async function run<Result>(execute: (token: string, signal: AbortSignal) => Promise<Result>) {
    const user = account.value
    if (!user || request) return

    request = new AbortController()
    const { signal } = request
    pending.value = true
    try {
      const token = await user.getIdToken()
      if (!signal.aborted) return await execute(token, signal)
    } catch (error) {
      if (!signal.aborted) throw error
    } finally {
      request = undefined
      pending.value = false
    }
  }

  return { run, pending, cancel }
}
