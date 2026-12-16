// packages/extensions/fireux-workspace/app/composables/useWorkspaceEntrance.ts
export function useWorkspaceEntrance(
  { auth, appUserDetail, createAppUser, provision }: ReturnType<typeof useWorkspace> & {
    provision: (signal: AbortSignal) => Promise<unknown>
  },
) {
  const busy = ref(false)
  const failed = ref(false)
  let pending: AbortController | undefined

  function cancel() {
    pending?.abort()
    pending = undefined
    busy.value = false
    failed.value = false
  }

  onScopeDispose(cancel)
  watch(auth.uid, cancel, { flush: 'sync' })

  async function run(action: (signal: AbortSignal) => Promise<unknown>) {
    if (busy.value) return
    const request = new AbortController()
    pending = request
    busy.value = true
    failed.value = false
    try {
      await action(request.signal)
      if (!request.signal.aborted && auth.uid.value) await appUserDetail.refresh()
    } catch {
      if (!request.signal.aborted) failed.value = true
    } finally {
      if (pending === request) {
        pending = undefined
        busy.value = false
      }
    }
  }

  if (import.meta.client) {
    watch(appUserDetail.missing, missing => {
      if (missing) void run(createAppUser)
    }, { immediate: true })
  }

  function createWorkspace() {
    if (appUserDetail.data.value?.myWorkspaces.length === 0) return run(provision)
  }

  function retry() {
    failed.value = false
    return appUserDetail.refresh()
  }

  return { busy, failed, createWorkspace, retry }
}
